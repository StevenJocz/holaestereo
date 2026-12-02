import { describe, expect, it } from "vitest";
import { mapPost, cleanArticle, categoryBySlug } from "@/lib/news";

describe("contenido de noticias", () => {
  it("conserva la ruta original, fecha y texto legible", () => {
    const post = mapPost({ id: 1, slug: "nota", link: "https://www.holaestereo.com/musica/nota/", date_gmt: "2026-10-03T21:00:00", title: { rendered: "Música &amp; vida" }, excerpt: { rendered: "<p>Una &amp; otra</p>" }, content: { rendered: "<p>Texto</p>" }, categories: [176] });
    expect(post.title).toBe("Música & vida");
    expect(post.linkPath).toBe("/musica/nota");
    expect(post.publishedAt.toISOString()).toBe("2026-10-03T21:00:00.000Z");
    expect(post.excerpt).toBe("Una & otra");
  });
  it("rechaza categorías desconocidas y elimina contenido inseguro", () => {
    expect(categoryBySlug("otro")).toBeUndefined();
    expect(cleanArticle('<p onclick="evil()">Hola<script>alert(1)</script></p>')).toBe("<p>Hola</p>");
  });
});
