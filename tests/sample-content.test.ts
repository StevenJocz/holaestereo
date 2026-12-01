import { describe, expect, it } from "vitest";
import { SAMPLE_ABOUT, SAMPLE_CATEGORIES, SAMPLE_POSTS } from "@/lib/sample-content";

describe("contenido de muestra de la portada", () => {
  it("tiene las 5 categorías del menú en orden", () => {
    expect(SAMPLE_CATEGORIES.map((c) => c.slug)).toEqual([
      "judiciales",
      "deportes",
      "entretenimiento",
      "musica",
      "tecnologia",
    ]);
  });

  it("tiene 6 noticias con enlace /{categoría}/{slug} e imagen remota", () => {
    expect(SAMPLE_POSTS).toHaveLength(6);
    for (const post of SAMPLE_POSTS) {
      expect(post.linkPath).toBe(`/${post.categorySlug}/${post.slug}`);
      expect(post.imagePath).toMatch(/^https:\/\/www\.holaestereo\.com\/wp-content\/uploads\//);
      expect(Number.isNaN(post.publishedAt.getTime())).toBe(false);
    }
  });

  it("tiene el texto de «Quiénes somos»", () => {
    expect(SAMPLE_ABOUT).toContain("Santa Fe de Antioquia");
  });
});
