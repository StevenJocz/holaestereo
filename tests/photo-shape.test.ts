import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PhotoShape, SHAPES, shapeFor } from "@/ui/home/PhotoShape";

describe("SHAPES", () => {
  it("tiene las cinco formas en orden", () => {
    expect(SHAPES).toEqual(["arco", "ovalo", "sello", "torre", "ola"]);
  });
});

describe("shapeFor", () => {
  it("reparte las formas de forma cíclica", () => {
    expect(shapeFor(0)).toBe("arco");
    expect(shapeFor(4)).toBe("ola");
    expect(shapeFor(5)).toBe("arco");
    // El plan decía shapeFor(12) === "torre", pero con el ciclo de 5 que fijan
    // los otros casos 12 % 5 = 2 es "sello"; "torre" es el 13.
    expect(shapeFor(12)).toBe("sello");
    expect(shapeFor(13)).toBe("torre");
  });

  it("rechaza índices negativos o no enteros", () => {
    expect(() => shapeFor(-1)).toThrow(RangeError);
    expect(() => shapeFor(1.5)).toThrow(RangeError);
  });
});

describe("PhotoShape", () => {
  const html = renderToString(createElement(PhotoShape, { src: "/x.jpg", alt: "", shape: "torre" }));

  it("recorta la foto con un clipPath en coordenadas relativas", () => {
    expect(html).toMatch(/<clipPath[^>]*clipPathUnits="objectBoundingBox"/);
  });

  it("es decorativa", () => {
    expect(html).toContain('aria-hidden="true"');
    expect(html).toMatch(/<img[^>]*alt=""/);
  });

  it("dibuja encima el contorno de línea con la misma forma", () => {
    expect(html).toContain('data-shape="torre"');
    const paths = html.match(/<path\b[^>]*\sd="([^"]+)"/g) ?? [];
    expect(paths.length).toBe(2);
    const [clip, line] = paths.map((p) => p.match(/\sd="([^"]+)"/)![1]);
    expect(line).toBe(clip);
  });

  it("todas las formas son distintas y caben en la caja de 0 a 1", () => {
    const ds = SHAPES.map((shape) => {
      const out = renderToString(createElement(PhotoShape, { src: "/x.jpg", alt: "", shape }));
      return out.match(/<path\b[^>]*\sd="([^"]+)"/)![1];
    });
    expect(new Set(ds).size).toBe(SHAPES.length);
    for (const d of ds) {
      for (const n of d.match(/-?\d*\.?\d+/g)!.map(Number)) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(1);
      }
    }
  });
});
