import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LivePlayer } from "@/ui/LivePlayer";
import { PlayerProvider } from "@/ui/player/PlayerProvider";

// El botón de la cabecera lee el reproductor global: el stream llega por PlayerProvider.
const render = (streamUrl?: string) =>
  renderToString(createElement(PlayerProvider, { streamUrl }, createElement(LivePlayer)));

describe("LivePlayer", () => {
  it("sin streamUrl muestra «Pronto» y queda deshabilitado", () => {
    const html = render();
    expect(html).toContain("Pronto");
    expect(html).not.toContain("En vivo");
    expect(html).toMatch(/<button[^>]*disabled/);
  });

  it("con streamUrl muestra «En vivo»", () => {
    const html = render("https://x/s");
    expect(html).toContain("En vivo");
    expect(html).not.toContain("Pronto");
    expect(html).not.toMatch(/<button[^>]*disabled/);
  });

  it("fuera del proveedor se comporta como sin stream", () => {
    expect(renderToString(createElement(LivePlayer))).toContain("Pronto");
  });
});
