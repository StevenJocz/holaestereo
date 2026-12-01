import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroArt } from "@/ui/home/HeroArt";

describe("HeroArt", () => {
  const html = renderToString(createElement(HeroArt));

  it("es decorativo: el SVG va oculto a los lectores de pantalla", () => {
    expect(html).toMatch(/^<svg[^>]*aria-hidden="true"/);
    expect(html).toContain('focusable="false"');
  });

  it("dibuja el puente, la iglesia y el relieve", () => {
    for (const motif of ["puente", "iglesia", "relieve"]) {
      expect(html).toContain(`data-motif="${motif}"`);
    }
  });

  it("es dibujo lineal: sin imágenes ni fotos", () => {
    expect(html).not.toContain("<image");
    expect(html).not.toContain("<img");
  });

  it("todos los trazos son <path pathLength=\"1\"> para animarlos", () => {
    const paths = html.match(/<path\b[^>]*>/g) ?? [];
    expect(paths.length).toBeGreaterThan(10);
    for (const path of paths) expect(path).toContain('pathLength="1"');
    expect(html).not.toMatch(/<(circle|ellipse|rect|line|polyline|polygon)\b/);
  });
});
