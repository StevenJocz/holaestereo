"use client";

import { usePlayer } from "./player/PlayerProvider";

/**
 * Botón redondo rojo fijo en la cabecera. Controla el reproductor global (el
 * mismo que la barra inferior); sin stream, queda deshabilitado con «Pronto».
 */
export function LivePlayer() {
  const { status, available, toggle } = usePlayer();

  if (!available) {
    return (
      <button type="button" className="live-player" disabled aria-label="Transmisión en vivo: pronto">
        <span className="live-player__label">Pronto</span>
      </button>
    );
  }

  const active = status === "loading" || status === "playing";

  return (
    <button
      type="button"
      className="live-player"
      data-playing={status === "playing" ? "true" : undefined}
      aria-pressed={active}
      aria-label={active ? "Pausar la transmisión en vivo" : "Escuchar la transmisión en vivo"}
      onClick={toggle}
    >
      <span className="live-player__dot" aria-hidden="true" />
      <span className="live-player__label">En vivo</span>
    </button>
  );
}
