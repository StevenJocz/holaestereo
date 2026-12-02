import { and, count, desc, eq, inArray, ne } from "drizzle-orm";
import { schema, type Db } from "@/lib/db";
import type { PostCard } from "@/lib/types";
import { sanitizeHtml } from "@/lib/sanitize";

export type { PostCard };
export type PostFull = PostCard & { contentHtml: string };

export const NAV_CATEGORIES = ["judiciales", "deportes", "entretenimiento", "musica", "tecnologia"] as const;

const { posts, categories, media, pages } = schema;

/** WordPress guarda los nombres sin tilde; el sitio los muestra bien escritos. */
const DISPLAY_NAMES: Record<string, string> = {
  musica: "Música",
  tecnologia: "Tecnología",
  galerias: "Galerías",
};
const fixName = <T extends { slug?: string; categorySlug?: string; name?: string; categoryName?: string }>(row: T): T => {
  const slug = row.categorySlug ?? row.slug ?? "";
  const display = DISPLAY_NAMES[slug];
  if (!display) return row;
  return "categoryName" in row ? { ...row, categoryName: display } : { ...row, name: display };
};

const cardColumns = {
  title: posts.title,
  slug: posts.slug,
  linkPath: posts.linkPath,
  categorySlug: categories.slug,
  categoryName: categories.name,
  excerpt: posts.excerpt,
  publishedAt: posts.publishedAt,
  imagePath: media.path,
};

function cardQuery(db: Db) {
  return db
    .select(cardColumns)
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .leftJoin(media, eq(posts.featuredMediaId, media.id));
}

export async function listCategories(db: Db): Promise<{ slug: string; name: string; count: number }[]> {
  const rows = await db
    .select({ slug: categories.slug, name: categories.name, count: count(posts.id) })
    .from(categories)
    .leftJoin(posts, eq(posts.categoryId, categories.id))
    .where(ne(categories.slug, "uncategorized"))
    .groupBy(categories.id)
    .orderBy(categories.name);
  return rows.map((r) => fixName({ ...r, count: Number(r.count) }));
}

export async function listPosts(
  db: Db,
  opts: { categorySlug?: string; categorySlugs?: readonly string[]; page?: number; pageSize?: number } = {},
): Promise<{ items: PostCard[]; total: number; pages: number }> {
  const pageSize = Math.max(1, opts.pageSize ?? 12);
  const page = Number.isFinite(opts.page) && (opts.page as number) >= 1 ? Math.floor(opts.page as number) : 1;
  const where = opts.categorySlug
    ? eq(categories.slug, opts.categorySlug)
    : opts.categorySlugs
      ? inArray(categories.slug, [...opts.categorySlugs])
      : undefined;

  const [{ n }] = await db
    .select({ n: count() })
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .where(where);
  const total = Number(n);
  const items = await cardQuery(db)
    .where(where)
    .orderBy(desc(posts.publishedAt), desc(posts.id))
    .limit(pageSize)
    .offset((page - 1) * pageSize);
  return { items: items.map(fixName), total, pages: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function latestPosts(db: Db, n: number): Promise<PostCard[]> {
  const rows = await cardQuery(db).orderBy(desc(posts.publishedAt), desc(posts.id)).limit(n);
  return rows.map(fixName);
}

export async function getPost(db: Db, categorySlug: string, slug: string): Promise<PostFull | null> {
  const [row] = await db
    .select({ ...cardColumns, contentHtml: posts.contentHtml })
    .from(posts)
    .innerJoin(categories, eq(posts.categoryId, categories.id))
    .leftJoin(media, eq(posts.featuredMediaId, media.id))
    .where(and(eq(categories.slug, categorySlug), eq(posts.slug, slug)))
    .limit(1);
  return row ? fixName({ ...row, contentHtml: sanitizeHtml(row.contentHtml) }) : null;
}

export async function getPage(db: Db, slug: string): Promise<{ title: string; contentHtml: string } | null> {
  const [row] = await db.select().from(pages).where(eq(pages.slug, slug)).limit(1);
  return row ? { title: row.title, contentHtml: sanitizeHtml(row.contentHtml) } : null;
}

export async function getCategory(db: Db, slug: string): Promise<{ slug: string; name: string } | null> {
  const [row] = await db
    .select({ slug: categories.slug, name: categories.name })
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);
  return row ? fixName(row) : null;
}
