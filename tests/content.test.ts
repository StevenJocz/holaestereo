import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { schema, type DbHandle } from "@/lib/db";
import { getPost, latestPosts, listCategories, listPosts } from "@/lib/content";
import { makeDb } from "./helpers";

describe("content", () => {
  let h: DbHandle;
  beforeAll(async () => {
    h = await makeDb();
    const { db } = h;
    const [a, b, u] = await db
      .insert(schema.categories)
      .values([
        { slug: "judiciales", name: "Judiciales" },
        { slug: "deportes", name: "Deportes" },
        { slug: "uncategorized", name: "Sin categoría" },
      ])
      .returning();
    const rows = Array.from({ length: 15 }, (_, i) => {
      const cat = i < 10 ? a : b;
      return {
        slug: `n${i}`,
        title: `Noticia ${i}`,
        contentHtml: "<p>x</p><script>alert(1)</script>",
        publishedAt: new Date(Date.UTC(2025, 0, 1 + i)),
        linkPath: `/${cat.slug}/n${i}/`,
        categoryId: cat.id,
      };
    });
    rows.push({
      slug: "huerfana",
      title: "Huérfana",
      contentHtml: "<p>y</p>",
      publishedAt: new Date(Date.UTC(2024, 0, 1)),
      linkPath: "/uncategorized/huerfana/",
      categoryId: u.id,
    });
    await db.insert(schema.posts).values(rows);
  });
  afterAll(() => h.close());

  it("pagina de a 12 y ordena por fecha desc", async () => {
    const r = await listPosts(h.db);
    expect(r.items).toHaveLength(12);
    expect(r.total).toBe(16);
    expect(r.pages).toBe(2);
    expect(r.items[0].title).toBe("Noticia 14");
  });
  it("page 0 equivale a 1; página fuera de rango queda vacía", async () => {
    expect((await listPosts(h.db, { page: 0 })).items[0].title).toBe("Noticia 14");
    expect((await listPosts(h.db, { page: 999 })).items).toEqual([]);
  });
  it("filtra por categoría", async () => {
    const r = await listPosts(h.db, { categorySlug: "deportes" });
    expect(r.total).toBe(5);
  });
  it("getPost exige la categoría correcta y limpia el HTML", async () => {
    expect(await getPost(h.db, "deportes", "n0")).toBeNull();
    const p = await getPost(h.db, "judiciales", "n0");
    expect(p?.contentHtml).not.toContain("script");
  });
  it("listCategories excluye uncategorized; sus entradas abren por URL", async () => {
    const cats = await listCategories(h.db);
    expect(cats.map((c) => c.slug)).toEqual(["deportes", "judiciales"]);
    expect(await getPost(h.db, "uncategorized", "huerfana")).not.toBeNull();
  });
  it("latestPosts devuelve n", async () => {
    expect(await latestPosts(h.db, 3)).toHaveLength(3);
  });
});
