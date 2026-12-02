"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { STATION } from "@/lib/site";
import { INITIAL_STATE, reduce, type PlayerStatus } from "./state";

export type Player = {
  status: PlayerStatus;
  volume: number;
  muted: boolean;
  /** Hay stream configurado (STREAM_URL). Sin él, todo queda en «Pronto». */
  available: boolean;
  nowPlaying: string | null;
  toggle(): void;
  setVolume(v: number): void;
  toggleMute(): void;
};

const noop = () => {};

const PlayerContext = createContext<Player>({
  ...INITIAL_STATE,
  available: false,
  nowPlaying: null,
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
  const [nowPlaying, setNowPlaying] = useState<string | null>(null);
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
  useEffect(() => {
    if (status !== "playing") return;
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const response = await fetch("/api/radio/metadata", { cache: "no-store", signal: controller.signal });
        const data: { title?: unknown } = await response.json();
        if (!controller.signal.aborted) setNowPlaying(typeof data.title === "string" && data.title ? data.title : null);
      } catch { if (!controller.signal.aborted) setNowPlaying(null); }
    };
    void refresh();
    const timer = setInterval(refresh, 30000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [status]);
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
      title: (status === "playing" && nowPlaying) || STATION.name,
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
  }, [streamUrl, start, stop, nowPlaying, status]);

  useEffect(() => {
    if (!streamUrl || !("mediaSession" in navigator)) return;
    navigator.mediaSession.playbackState =
      status === "playing" || status === "loading" ? "playing" : status === "paused" ? "paused" : "none";
  }, [streamUrl, status]);

  const value = useMemo<Player>(
    () => ({ ...state, available: Boolean(streamUrl), nowPlaying: status === "playing" ? nowPlaying : null, toggle, setVolume, toggleMute }),
    [state, status, streamUrl, nowPlaying, toggle, setVolume, toggleMute],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {streamUrl ? <audio ref={audioRef} preload="none" /> : null}
    </PlayerContext.Provider>
  );
}
