import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LivePlayer } from "@/ui/LivePlayer";

describe("LivePlayer", () => {
  it("sin streamUrl muestra «Pronto» y queda deshabilitado", () => {
    const html = renderToString(createElement(LivePlayer));
    expect(html).toContain("Pronto");
    expect(html).not.toContain("En vivo");
    expect(html).toMatch(/<button[^>]*disabled/);
  });

  it("con streamUrl muestra «En vivo»", () => {
    const html = renderToString(createElement(LivePlayer, { streamUrl: "https://x/s" }));
    expect(html).toContain("En vivo");
    expect(html).not.toContain("Pronto");
    expect(html).not.toMatch(/<button[^>]*disabled/);
  });
});
