"use client";

import { useEffect, useRef, useState } from "react";

type LivePlayerProps = {
  /** URL del stream de audio (variable STREAM_URL). Sin ella el botón muestra «Pronto». */
  streamUrl?: string;
};

/**
 * Botón redondo rojo fijo en la cabecera. Con stream, reproduce o pausa la
 * emisora; sin stream, queda deshabilitado con «Pronto».
 */
export function LivePlayer({ streamUrl }: LivePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  if (!streamUrl) {
    return (
      <button type="button" className="live-player" disabled aria-label="Transmisión en vivo: pronto">
        <span className="live-player__label">Pronto</span>
      </button>
    );
  }

  const toggle = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(streamUrl);
      audioRef.current.preload = "none";
    }
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      className="live-player"
      data-playing={playing ? "true" : undefined}
      aria-pressed={playing}
      aria-label={playing ? "Pausar la transmisión en vivo" : "Escuchar la transmisión en vivo"}
      onClick={toggle}
    >
      <span className="live-player__dot" aria-hidden="true" />
      <span className="live-player__label">En vivo</span>
    </button>
  );
}
