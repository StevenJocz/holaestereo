import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Voices } from "@/ui/home/Voices";

describe("franja de voces", () => {
  it("presenta las voces identificadas sin atribuir un retrato incierto", () => {
    const html = renderToStaticMarkup(createElement(Voices));
    expect(html).toContain("Nanys Patricia Meneses");
    expect(html).toContain("Charly Gómez");
    expect(html).toContain("locutor2.png");
    expect(html).not.toContain("Yurani-Locutora");
  });
});
