import fs from "node:fs";
import path from "node:path";
import { eq, sql } from "drizzle-orm";
import { schema, type Db } from "@/lib/db";
import { decodeEntities, mapPost } from "./map";
import { mediaPathFor, rewriteMediaUrls } from "./media";
import type { WpCategory, WpClient, WpMedia, WpPage, WpPost } from "./types";

export type ImportDeps = {
  client: WpClient;
  download: (url: string, dest: string) => Promise<boolean>;
  /** Directorio que corresponde a `/media` (p. ej. `public/media`). */
  mediaDir: string;
};

export type ImportResult = {
  posts: number;
  categories: number;
  media: number;
  pages: number;
  failedMedia: string[];
};

type Table = typeof schema.posts | typeof schema.categories | typeof schema.media | typeof schema.pages;

async function count(db: Db, t: Table): Promise<number> {
  const [row] = await db.select({ n: sql<number>`count(*)` }).from(t);
  return Number(row.n);
}

export async function importAll(db: Db, deps: ImportDeps): Promise<ImportResult> {
  const { client, download, mediaDir } = deps;
  const failedMedia: string[] = [];

  const [wpCats, wpMedia, wpPosts, wpPages] = await Promise.all([
    client.fetchAll<WpCategory>("categories"),
    client.fetchAll<WpMedia>("media"),
    client.fetchAll<WpPost>("posts"),
    client.fetchAll<WpPage>("pages"),
  ]);

  // 1. Categorías
  for (const c of wpCats) {
    const set = { slug: c.slug, name: decodeEntities(c.name) };
    await db
      .insert(schema.categories)
      .values({ wpId: c.id, ...set })
      .onConflictDoUpdate({ target: schema.categories.wpId, set });
  }

  // 2. Medios: colección + URLs halladas en el HTML
  const mapped = wpPosts.map(mapPost);
  const postHtml = mapped.map((p) => rewriteMediaUrls(p.contentHtml));
  const pageHtml = wpPages.map((p) => rewriteMediaUrls(p.content.rendered));
  const mediaByUrl = new Map<string, { wpId: number | null; alt: string; mimeType: string | null }>();
  for (const m of wpMedia) mediaByUrl.set(m.source_url, { wpId: m.id, alt: m.alt_text ?? "", mimeType: m.mime_type });
  for (const r of [...postHtml, ...pageHtml])
    for (const u of r.urls) if (!mediaByUrl.has(u)) mediaByUrl.set(u, { wpId: null, alt: "", mimeType: null });

  for (const [url, meta] of mediaByUrl) {
    const p = mediaPathFor(url);
    if (!p) continue;
    const dest = path.join(mediaDir, p.slice("/media/".length));
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      if (!(await download(url, dest))) {
        failedMedia.push(url);
        continue;
      }
    }
    const set = { sourceUrl: url, alt: meta.alt, mimeType: meta.mimeType };
    await db.insert(schema.media).values({ path: p, ...set }).onConflictDoUpdate({ target: schema.media.path, set });
    if (meta.wpId !== null) await db.update(schema.media).set({ wpId: meta.wpId }).where(eq(schema.media.path, p));
  }

  const catIds = new Map((await db.select().from(schema.categories)).map((c) => [c.wpId, c.id]));
  const mediaIds = new Map((await db.select().from(schema.media)).map((m) => [m.wpId, m.id]));

  // 3. Entradas
  for (let i = 0; i < mapped.length; i++) {
    const p = mapped[i];
    const set = {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      contentHtml: postHtml[i].html,
      publishedAt: p.publishedAt,
      linkPath: p.linkPath,
      categoryId: catIds.get(p.categoryWpId) ?? null,
      featuredMediaId: p.featuredMediaWpId === null ? null : (mediaIds.get(p.featuredMediaWpId) ?? null),
    };
    await db.insert(schema.posts).values({ wpId: p.wpId, ...set }).onConflictDoUpdate({ target: schema.posts.wpId, set });
  }

  // 4. Páginas
  for (let i = 0; i < wpPages.length; i++) {
    const p = wpPages[i];
    const set = { slug: p.slug, title: decodeEntities(p.title.rendered), contentHtml: pageHtml[i].html };
    await db.insert(schema.pages).values({ wpId: p.id, ...set }).onConflictDoUpdate({ target: schema.pages.wpId, set });
  }

  return {
    posts: await count(db, schema.posts),
    categories: await count(db, schema.categories),
    media: await count(db, schema.media),
    pages: await count(db, schema.pages),
    failedMedia,
  };
}
