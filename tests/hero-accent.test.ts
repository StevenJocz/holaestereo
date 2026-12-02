import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Hero } from "@/ui/home/Hero";

describe("detalle de la marca en portada", () => {
  it("acompaña el texto Hola con ondas y admiración decorativas en ambas disposiciones", () => {
    const html = renderToStaticMarkup(createElement(Hero));
    expect(html.match(/class="hero__accent"/g)).toHaveLength(2);
    expect(html.match(/data-part="waves"/g)).toHaveLength(2);
    expect(html.match(/data-part="exclamation"/g)).toHaveLength(2);
  });

  it("conserva Hola como texto separado junto al detalle gráfico", () => {
    const html = renderToStaticMarkup(createElement(Hero));
    expect(html.match(/class="hero__hola"/g)).toHaveLength(2);
    expect(html.match(/class="fit-text hero__hola-text">Hola/g)).toHaveLength(2);
  });
});
