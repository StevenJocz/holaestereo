"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { STATION } from "@/lib/site";
import { FitText } from "../FitText";
import { Marquee } from "../Marquee";
import { REVEAL, SplitChars } from "../SplitReveal";
import { useFitWords } from "../fitWords";
import { HeroArt } from "./HeroArt";
import "./hero-art.css";

/**
 * Entrada medida en la referencia: el nombre crece letra por letra dentro de
 * un marco con esquinas; 0.65 s después, una pila de paneles crece desde el
 * centro (escala 0 → destino, recorte del 25 % → 0, 0.15 s entre paneles,
 * expo.out) y el último cubre todo el lienzo. Aquí los paneles son de color
 * (sin fotos) y el último lleva el nombre y la frecuencia.
 */
const INTRO = { panelsAt: 0.65, panelGap: 0.15, panel: 1.6 } as const;
/** Escala y giro final de cada panel fantasma (el último, el principal, queda a 1 y 0°). */
const GHOSTS = [
  { scale: 0.3, rotate: -3.8, color: "blue" },
  { scale: 0.45, rotate: 2.5, color: "red" },
  { scale: 0.6, rotate: -3.8, color: "blue" },
  { scale: 0.75, rotate: 2.3, color: "red" },
] as const;
/**
 * Los trazos del fondo (HeroArt) empiezan a dibujarse cuando el nombre ya
 * creció letra por letra y el panel principal está abriendo.
 */
const LETTERS = "HolaEstereo".length;
const ART_DELAY =
  Math.max(REVEAL.duration + REVEAL.stagger * (LETTERS - 1), INTRO.panelsAt + GHOSTS.length * INTRO.panelGap) + 0.25;

/** Un pequeño guiño al signo y las ondas del logotipo, manteniendo el nombre como texto. */
function BrandAccent() {
  return (
    <svg className="hero__accent" viewBox="0 0 125 120" aria-hidden="true" focusable="false">
      <g data-part="waves" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="9">
        <path d="M5 25c17 4 26 19 24 35M9 13c24 5 39 26 36 49M13 2c32 6 51 33 47 62" />
      </g>
      <g data-part="exclamation" fill="#fe0405" transform="translate(17 0) scale(1.08)">
        <path d="M61 80c4-25 15-56 27-68 6-6 13-8 15-2 1 3-1 7-5 12C85 39 78 58 72 81c-2 9-12 9-11-1Z" />
        <ellipse cx="57" cy="103" rx="14" ry="11" transform="rotate(-43 57 103)" />
      </g>
    </svg>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  useFitWords(frameRef, ".hero__word");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.intro = "done";
      return;
    }

    const chars = root.querySelectorAll(".hero__word .split__char");
    const ghosts = Array.from(root.querySelectorAll<HTMLElement>(".hero__ghost"));
    const panel = root.querySelector<HTMLElement>(".hero__panel");
    const timeline = gsap.timeline({ onComplete: () => void (root.dataset.intro = "done") });

    timeline.fromTo(
      chars,
      { scaleY: 0, transformOrigin: "50% 100%" },
      { scaleY: 1, duration: REVEAL.duration, stagger: REVEAL.stagger, ease: REVEAL.ease, clearProps: "transform" },
      0,
    );
    [...ghosts, panel].forEach((el, i) => {
      if (!el) return;
      const ghost = GHOSTS[i];
      timeline.fromTo(
        el,
        { scale: 0, rotate: 0, clipPath: "inset(25% 25% 25% 25%)" },
        {
          scale: ghost ? ghost.scale : 1,
          rotate: ghost ? ghost.rotate : 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: INTRO.panel,
          ease: "expo.out",
        },
        INTRO.panelsAt + i * INTRO.panelGap,
      );
    });
    root.dataset.intro = "running";

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="hero"
      aria-labelledby="hero-title"
      style={{ "--hero-art-delay": `${ART_DELAY}s` } as React.CSSProperties}
    >
      <h1 id="hero-title" className="visually-hidden">
        {STATION.name} {STATION.frequency}
      </h1>

      <div className="hero__canvas" aria-hidden="true">
        <div ref={frameRef} className="hero__frame" data-fit-box="">
          <span className="corner-marks" />
          <span className="hero__word title-xl">
            <SplitChars text="Hola" />
          </span>
          <span className="hero__word title-xl">
            <SplitChars text="Estereo" />
          </span>
        </div>

        <div className="hero__stack">
          {GHOSTS.map((ghost, i) => (
            <div
              key={i}
              className={`hero__ghost bg-${ghost.color}`}
              style={{ "--ghost-scale": ghost.scale, "--ghost-rotate": `${ghost.rotate}deg` } as React.CSSProperties}
            />
          ))}
          <div className="hero__panel bg-blue">
            <div className="hero__portraits" aria-hidden="true">
              <div className="hero__portrait hero__portrait--first" />
              <div className="hero__portrait hero__portrait--second" />
              <div className="hero__portrait hero__portrait--third" />
              <div className="hero__portrait hero__portrait--larry" />
            </div>
            <HeroArt />
            <p className="hero__slogan">{STATION.slogan}</p>
            <div className="hero__name hero__name--wide">
              <div className="hero__hola"><div className="hero__hola-word"><FitText text="Hola" className="hero__hola-text" /></div><BrandAccent /></div>
              <div className="hero__estereo"><FitText text="Estereo" /></div>
            </div>
            <div className="hero__name hero__name--stacked">
              <div className="hero__hola"><div className="hero__hola-word"><FitText text="Hola" className="hero__hola-text" /></div><BrandAccent /></div>
              <FitText text="Estereo" />
            </div>
            <p className="hero__frequency">{STATION.frequency}</p>
            <p className="hero__place">
              <span>{STATION.city}</span>
              <span className="hero__place-dot"> · </span>
              <span>Occidente antioqueño</span>
            </p>
          </div>
        </div>
      </div>

      <div className="hero__marquees">
        <Marquee items={["Alegre y popular"]} />
        <Marquee items={["106.7 FM · Santa Fe de Antioquia"]} reverse className="marquee--blue" speed={97} />
      </div>
    </section>
  );
}
