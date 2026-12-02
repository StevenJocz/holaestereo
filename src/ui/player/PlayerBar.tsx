"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ON_AIR, STATION } from "@/lib/site";
import { usePlayer } from "./PlayerProvider";

const PROGRAMACION = { label: "Programación", href: "/programacion" };
const MENU_LINKS = [
  { label: "Contacto", href: "/contacto" },
  { label: "Política de privacidad", href: "/politica-de-privacidad" },
];

/** Alturas base de las barras de la onda (en % del alto), simétricas como en la referencia. */
const WAVE = [30, 45, 60, 40, 75, 55, 90, 65, 100, 70, 85, 50, 95, 60, 80, 45, 70, 100, 55, 85, 40, 65, 90, 50, 75, 35, 60, 45, 30];

const STATUS_TEXT = {
  idle: "",
  loading: "Conectando con la transmisión",
  playing: "Reproduciendo la transmisión en vivo",
  paused: "Transmisión en pausa",
  error: "No se pudo conectar con la transmisión",
} as const;

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <rect x="6.5" y="5" width="3.6" height="14" rx="1" fill="currentColor" />
      <rect x="13.9" y="5" width="3.6" height="14" rx="1" fill="currentColor" />
    </svg>
  );
}

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
      {muted ? (
        <path d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      ) : (
        <path
          d="M15 9a4.2 4.2 0 010 6M17.6 6.5a7.8 7.8 0 010 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <path
        d="M12 3.5a8.5 8.5 0 00-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1012 3.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M9.2 8.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.3.5.8 1.1 1.3 1.5.6.5 1.1.7 1.4.8.2.1.4 0 .5-.1l.6-.7c.1-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4 0 .5-.2 1.1-.6 1.4-.4.4-1.1.6-1.7.5-1-.2-2.2-.7-3.4-1.8-1.3-1.2-2-2.4-2.2-3.4-.2-.8.1-1.5.4-1.8z"
        fill="currentColor"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function KebabIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="player__icon">
      <circle cx="12" cy="5.5" r="1.8" fill="currentColor" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <circle cx="12" cy="18.5" r="1.8" fill="currentColor" />
    </svg>
  );
}

/** Elementos visibles del menú (los de móvil se ocultan con CSS en escritorio). */
const menuItems = (root: HTMLElement | null) =>
  Array.from(root?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []).filter((el) => el.offsetParent !== null);

/** Menú de tres puntos: Contacto y Privacidad; en móvil, también Programación y WhatsApp. */
function PlayerMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();


  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Al abrir con el teclado, el foco pasa al primer elemento.
  useEffect(() => {
    if (open) menuItems(rootRef.current)[0]?.focus();
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    const list = menuItems(rootRef.current);
    const i = list.indexOf(document.activeElement as HTMLElement);
    let next: HTMLElement | undefined;
    if (e.key === "ArrowDown") next = list[(i + 1) % list.length];
    else if (e.key === "ArrowUp") next = list[(i - 1 + list.length) % list.length];
    else if (e.key === "Home") next = list[0];
    else if (e.key === "End") next = list[list.length - 1];
    else if (e.key === "Tab") close(false);
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  return (
    <div className="player__menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="player__icon-button player__kebab"
        aria-label="Más opciones"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <KebabIcon />
      </button>
      <ul
        id={menuId}
        className="player__menu-list"
        role="menu"
        aria-label="Más opciones"
        hidden={!open}
        onKeyDown={onMenuKey}
      >
        <li role="none" className="player__menu-mobile">
          <Link role="menuitem" href={PROGRAMACION.href} className="player__menu-item" onClick={() => close(false)}>
            {PROGRAMACION.label}
          </Link>
        </li>
        <li role="none" className="player__menu-mobile">
          <a
            role="menuitem"
            href={STATION.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="player__menu-item"
            onClick={() => close(false)}
          >
            WhatsApp {STATION.whatsapp}
          </a>
        </li>
        {MENU_LINKS.map((link) => (
          <li role="none" key={link.href}>
            <Link role="menuitem" href={link.href} className="player__menu-item" onClick={() => close(false)}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Barra fija inferior con los controles de la transmisión. Lee el estado del
 * reproductor global, así que la cabecera y la barra siempre coinciden.
 */
export function PlayerBar() {
  const { status, volume, muted, available, nowPlaying, toggle, setVolume, toggleMute } = usePlayer();
  const active = status === "loading" || status === "playing";
  const shownVolume = muted ? 0 : volume;
  const percent = Math.round(shownVolume * 100);

  const meta = !available ? "Pronto" : status === "error" ? "Sin conexión" : "En vivo";

  return (
    <section className="player" data-status={status} aria-label={`Reproductor de ${STATION.name}`}>
      <div className="player__station">
        <span className="player__logo" aria-hidden="true">
          <span className="player__logo-image" />
        </span>
        <div className="player__name">
          <p className="player__title">{STATION.name}</p>
          <p className="player__meta">
            <span>{STATION.frequency}</span>
            <span aria-hidden="true">·</span>
            <span>{meta}</span>
            {available && status !== "error" ? <span className="player__live-dot" aria-hidden="true" /> : null}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="player__toggle"
        disabled={!available}
        aria-label={
          !available
            ? "Transmisión en vivo: pronto"
            : active
              ? "Pausar la transmisión en vivo"
              : "Escuchar la transmisión en vivo"
        }
        aria-pressed={available ? active : undefined}
        onClick={toggle}
      >
        {active ? <PauseIcon /> : <PlayIcon />}
        {status === "loading" ? <span className="player__spinner" aria-hidden="true" /> : null}
      </button>
      <span className="visually-hidden" role="status">
        {STATUS_TEXT[status]}
      </span>

      <div className="player__on-air">
        <p className="player__on-air-title">
          <span className="player__on-air-label">{ON_AIR.label}:</span> {nowPlaying || ON_AIR.title}
        </p>
        <p className="player__on-air-detail">{ON_AIR.detail}</p>
      </div>

      <div className="player__wave" aria-hidden="true">
        {WAVE.map((h, i) => (
          <span key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
        ))}
      </div>

      <div className="player__volume">
        <button
          type="button"
          className="player__icon-button player__mute"
          aria-label={muted ? "Activar el sonido" : "Silenciar"}
          aria-pressed={muted}
          onClick={toggleMute}
        >
          <SpeakerIcon muted={muted || volume === 0} />
        </button>
        <input
          type="range"
          className="player__slider"
          min={0}
          max={100}
          step={1}
          value={percent}
          aria-label="Volumen"
          aria-valuetext={`${percent} %`}
          style={{ "--fill": `${percent}%` } as React.CSSProperties}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
        />
      </div>

      <a
        href={STATION.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="player__icon-button player__whatsapp"
        aria-label={`Escribir por WhatsApp al ${STATION.whatsapp}`}
      >
        <WhatsAppIcon />
      </a>

      <Link href={PROGRAMACION.href} className="player__schedule">
        <CalendarIcon />
        <span>{PROGRAMACION.label}</span>
      </Link>

      <PlayerMenu />
    </section>
  );
}
