import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { schema, type DbHandle } from "@/lib/db";
import { makeDb } from "./helpers";

describe("esquema", () => {
  let h: DbHandle;
  beforeAll(async () => {
    h = await makeDb();
  });
  afterAll(() => h.close());

  it("guarda entradas ligadas a categoría y exige linkPath único", async () => {
    const { db } = h;
    const [cat] = await db.insert(schema.categories).values({ slug: "judiciales", name: "Judiciales" }).returning();
    const base = {
      slug: "x",
      title: "T",
      contentHtml: "<p>a</p>",
      publishedAt: new Date("2025-01-01T00:00:00Z"),
      linkPath: "/judiciales/x/",
      categoryId: cat.id,
    };
    await db.insert(schema.posts).values(base);
    const [row] = await db.select().from(schema.posts).where(eq(schema.posts.slug, "x"));
    expect(row.slug).toBe("x");
    expect(row.linkPath).toBe("/judiciales/x/");
    await expect(db.insert(schema.posts).values({ ...base, wpId: 2 })).rejects.toThrow();
  });
});
