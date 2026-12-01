"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import { STATION } from "@/lib/site";
import { INITIAL_STATE, reduce, type PlayerStatus } from "./state";

export type Player = {
  status: PlayerStatus;
  volume: number;
  muted: boolean;
  /** Hay stream configurado (STREAM_URL). Sin él, todo queda en «Pronto». */
  available: boolean;
  toggle(): void;
  setVolume(v: number): void;
  toggleMute(): void;
};

const noop = () => {};

const PlayerContext = createContext<Player>({
  ...INITIAL_STATE,
  available: false,
  toggle: noop,
  setVolume: noop,
  toggleMute: noop,
});

/** Estado del reproductor global. Fuera de `PlayerProvider` se comporta como si no hubiera stream. */
export function usePlayer(): Player {
  return useContext(PlayerContext);
}

/**
 * Dueño del único <audio> del sitio. Vive en el layout raíz, que Next.js no
 * desmonta al navegar entre páginas, así que la transmisión sigue sonando.
 */
export function PlayerProvider({ streamUrl, children }: { streamUrl?: string; children?: React.ReactNode }) {
  const [state, dispatch] = useReducer(reduce, INITIAL_STATE);
  const audioRef = useRef<HTMLAudioElement>(null);
  /** El oyente quiere escuchar. Distingue una pausa propia de una externa (teclas multimedia, corte). */
  const wantRef = useRef(false);

  /** Vacía la fuente: al reanudar se vuelve a unir al vivo y no suena audio viejo del búfer. */
  const release = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.removeAttribute("src");
    audio.load();
  }, []);

  const stop = useCallback(() => {
    wantRef.current = false;
    audioRef.current?.pause();
    release();
    dispatch({ type: "pause" });
  }, [release]);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !streamUrl) return;
    wantRef.current = true;
    dispatch({ type: "play" });
    audio.src = streamUrl;
    audio.play().catch((err: unknown) => {
      // AbortError: el oyente pausó antes de que arrancara; no es un fallo.
      if (err instanceof DOMException && err.name === "AbortError") return;
      if (!wantRef.current) return;
      wantRef.current = false;
      release();
      dispatch({ type: "error" });
    });
  }, [streamUrl, release]);

  const status = state.status;
  const toggle = useCallback(() => {
    if (status === "loading" || status === "playing") stop();
    else start();
  }, [status, start, stop]);

  const setVolume = useCallback((volume: number) => dispatch({ type: "setVolume", volume }), []);
  const toggleMute = useCallback(() => dispatch({ type: "toggleMute" }), []);

  // Sincroniza el estado con lo que hace el <audio> por su cuenta.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlaying = () => dispatch({ type: "playing" });
    const onWaiting = () => dispatch({ type: "waiting" });
    const onPause = () => {
      if (wantRef.current) {
        // Pausa externa (teclas multimedia, auriculares) o fin del stream.
        wantRef.current = false;
        release();
      }
      dispatch({ type: "pause" });
    };
    const onError = () => {
      // Vaciar la fuente a propósito no es un error.
      if (!wantRef.current) return;
      wantRef.current = false;
      release();
      dispatch({ type: "error" });
    };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onPause);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [release]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = state.volume;
    audio.muted = state.muted;
  }, [state.volume, state.muted]);

  // Controles del sistema (pantalla bloqueada, teclas multimedia).
  useEffect(() => {
    if (!streamUrl || !("mediaSession" in navigator)) return;
    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({
      title: STATION.name,
      artist: `${STATION.frequency} · En vivo`,
      artwork: [{ src: "/brand/logo-large.png" }],
    });
    session.setActionHandler("play", start);
    session.setActionHandler("pause", stop);
    session.setActionHandler("stop", stop);
    return () => {
      session.setActionHandler("play", null);
      session.setActionHandler("pause", null);
      session.setActionHandler("stop", null);
    };
  }, [streamUrl, start, stop]);

  useEffect(() => {
    if (!streamUrl || !("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState =
      status === "playing" || status === "loading" ? "playing" : status === "paused" ? "paused" : "none";
  }, [streamUrl, status]);

  const value = useMemo<Player>(
    () => ({ ...state, available: Boolean(streamUrl), toggle, setVolume, toggleMute }),
    [state, streamUrl, toggle, setVolume, toggleMute],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {streamUrl ? <audio ref={audioRef} preload="none" /> : null}
    </PlayerContext.Provider>
  );
}
