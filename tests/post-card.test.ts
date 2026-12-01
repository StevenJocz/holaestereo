import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { PostCard as PostCardData } from "@/lib/types";
import { PostCard } from "@/ui/PostCard";

const base: PostCardData = {
  title: "Gran feria en Santa Fe de Antioquia",
  slug: "gran-feria",
  linkPath: "/entretenimiento/gran-feria",
  categorySlug: "entretenimiento",
  categoryName: "Entretenimiento",
  excerpt: "La feria vuelve con música y desfiles.",
  publishedAt: new Date("2026-10-05T12:00:00Z"),
  imagePath: null,
};

describe("PostCard", () => {
  it("sin imagen muestra el bloque de color y ninguna <img>", () => {
    const html = renderToString(createElement(PostCard, { post: { ...base, imagePath: null } }));
    expect(html).toContain('data-placeholder="true"');
    expect(html).not.toContain("<img");
    expect(html).toContain(base.title);
    expect(html).toContain('href="/entretenimiento/gran-feria"');
  });

  it("con imagen muestra <img> con esa ruta", () => {
    const html = renderToString(
      createElement(PostCard, { post: { ...base, imagePath: "/media/2026/10/a.png" } }),
    );
    expect(html).toMatch(/<img[^>]*src="\/media\/2026\/10\/a\.png"/);
    expect(html).not.toContain('data-placeholder="true"');
  });
});
