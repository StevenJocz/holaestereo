/**
 * Estado del reproductor como función pura: el proveedor despacha aquí las
 * órdenes del oyente (play, pausa, volumen) y los eventos del <audio>.
 */

export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "error";

export type PlayerState = {
  status: PlayerStatus;
  /** Entre 0 y 1. Silenciar no lo toca, para recuperarlo al reactivar. */
  volume: number;
  muted: boolean;
};

export type PlayerEvent =
  /** El oyente pide escuchar. */
  | { type: "play" }
  /** El <audio> ya suena (evento `playing`). */
  | { type: "playing" }
  /** El <audio> se queda sin datos a mitad de la transmisión (evento `waiting`). */
  | { type: "waiting" }
  /** Pausa del oyente, de las teclas multimedia o fin del stream (`pause`, `ended`). */
  | { type: "pause" }
  | { type: "error" }
  | { type: "setVolume"; volume: number }
  | { type: "toggleMute" };

/** Volumen al reactivar el sonido si el oyente lo había bajado a 0. */
export const DEFAULT_VOLUME = 0.8;

export const INITIAL_STATE: PlayerState = { status: "idle", volume: DEFAULT_VOLUME, muted: false };

const clamp = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0);

export function reduce(state: PlayerState, event: PlayerEvent): PlayerState {
  switch (event.type) {
    case "play":
      return state.status === "loading" || state.status === "playing" ? state : { ...state, status: "loading" };
    case "playing":
      return { ...state, status: "playing" };
    case "waiting":
      return state.status === "playing" ? { ...state, status: "loading" } : state;
    case "pause":
      return state.status === "loading" || state.status === "playing" ? { ...state, status: "paused" } : state;
    case "error":
      return { ...state, status: "error" };
    case "setVolume": {
      const volume = clamp(event.volume);
      return { ...state, volume, muted: volume === 0 ? state.muted : false };
    }
    case "toggleMute":
      if (state.muted) {
        return { ...state, muted: false, volume: state.volume === 0 ? DEFAULT_VOLUME : state.volume };
      }
      return { ...state, muted: true };
  }
}
