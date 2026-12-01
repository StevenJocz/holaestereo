import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PlayerBar } from "@/ui/player/PlayerBar";
import { PlayerProvider } from "@/ui/player/PlayerProvider";
import { INITIAL_STATE, reduce, type PlayerState } from "@/ui/player/state";

const at = (patch: Partial<PlayerState>): PlayerState => ({ ...INITIAL_STATE, ...patch });

describe("reduce", () => {
  it("idle con play pasa a loading", () => {
    expect(reduce(at({ status: "idle" }), { type: "play" }).status).toBe("loading");
  });

  it("loading con playing pasa a playing", () => {
    expect(reduce(at({ status: "loading" }), { type: "playing" }).status).toBe("playing");
  });

  it("playing con pause pasa a paused", () => {
    expect(reduce(at({ status: "playing" }), { type: "pause" }).status).toBe("paused");
  });

  it("paused con play vuelve a loading", () => {
    expect(reduce(at({ status: "paused" }), { type: "play" }).status).toBe("loading");
  });

  it("cualquier estado con error pasa a error", () => {
    for (const status of ["idle", "loading", "playing", "paused", "error"] as const) {
      expect(reduce(at({ status }), { type: "error" }).status).toBe("error");
    }
  });

  it("un pause en idle no inventa un estado", () => {
    expect(reduce(at({ status: "idle" }), { type: "pause" }).status).toBe("idle");
  });

  it("setVolume queda entre 0 y 1", () => {
    expect(reduce(INITIAL_STATE, { type: "setVolume", volume: 1.7 }).volume).toBe(1);
    expect(reduce(INITIAL_STATE, { type: "setVolume", volume: -1 }).volume).toBe(0);
    expect(reduce(INITIAL_STATE, { type: "setVolume", volume: 0.42 }).volume).toBe(0.42);
  });

  it("toggleMute conserva el volumen previo al reactivar", () => {
    const loud = reduce(INITIAL_STATE, { type: "setVolume", volume: 0.6 });
    const muted = reduce(loud, { type: "toggleMute" });
    expect(muted.muted).toBe(true);
    expect(muted.volume).toBe(0.6);
    const back = reduce(muted, { type: "toggleMute" });
    expect(back.muted).toBe(false);
    expect(back.volume).toBe(0.6);
  });

  it("mover el volumen por encima de 0 quita el silencio", () => {
    const muted = reduce(INITIAL_STATE, { type: "toggleMute" });
    expect(reduce(muted, { type: "setVolume", volume: 0.3 }).muted).toBe(false);
  });
});

describe("PlayerBar", () => {
  it("sin streamUrl muestra «Pronto» y el botón play queda deshabilitado", () => {
    const html = renderToString(createElement(PlayerProvider, null, createElement(PlayerBar)));
    expect(html).toContain("Pronto");
    expect(html).toMatch(/<button[^>]*class="player__toggle"[^>]*disabled/);
    expect(html).not.toContain("<audio");
  });

  it("con streamUrl el botón play está activo y existe un único <audio>", () => {
    const html = renderToString(
      createElement(PlayerProvider, { streamUrl: "https://x/s" }, createElement(PlayerBar)),
    );
    expect(html).not.toContain("Pronto");
    expect(html).not.toMatch(/<button[^>]*class="player__toggle"[^>]*disabled/);
    expect(html.match(/<audio/g)).toHaveLength(1);
  });
});
