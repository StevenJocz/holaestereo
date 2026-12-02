import { describe, expect, it } from "vitest";
import { mapPost } from "@/lib/wp/map";
import { rewriteMediaUrls } from "@/lib/wp/media";
import type { WpPost } from "@/lib/wp/types";
import posts from "./fixtures/wp-posts.json";

describe("mapPost", () => {
  it("decodifica entidades del título", () => {
    expect(mapPost(posts[0] as WpPost).title).toBe("Medellín – hoy & mañana");
  });
  it("saca linkPath de la URL", () => {
    expect(mapPost(posts[0] as WpPost).linkPath).toBe("/judiciales/capturan-en-medellin/");
  });
  it("limpia etiquetas del extracto y trata featured_media 0 como null", () => {
    expect(mapPost(posts[0] as WpPost).excerpt).toBe("Resumen – corto");
    expect(mapPost(posts[1] as WpPost).featuredMediaWpId).toBeNull();
  });
});

describe("rewriteMediaUrls", () => {
  it("reescribe src y srcset y devuelve URLs únicas", () => {
    const r = rewriteMediaUrls((posts[0] as WpPost).content.rendered);
    expect(r.urls).toHaveLength(2);
    expect(r.html).toContain('src="/media/2025/03/a.jpg"');
    expect(r.html).toContain("/media/2025/03/a-300x200.jpg 300w");
    expect(r.html).not.toContain("holaestereo.com/wp-content");
  });
  it("no toca URLs ajenas a uploads", () => {
    const html =
      '<img src="https://otro.com/wp-content/uploads/2025/03/x.jpg"><a href="https://www.holaestereo.com/x/">x</a>';
    const r = rewriteMediaUrls(html);
    expect(r.html).toBe(html);
    expect(r.urls).toEqual([]);
  });
});

describe("rewriteMediaUrls con query", () => {
  it("quita ?_=1 de la ruta y de la URL a descargar", () => {
    const r = rewriteMediaUrls('<source src="https://www.holaestereo.com/wp-content/uploads/2025/09/v.mp4?_=1">');
    expect(r.html).toBe('<source src="/media/2025/09/v.mp4?_=1">');
    expect(r.urls).toEqual(["https://www.holaestereo.com/wp-content/uploads/2025/09/v.mp4"]);
  });
});
