"use client";

import { gsap } from "gsap";
import { Fragment, useEffect, useRef } from "react";

/**
 * Medido en la referencia: cada letra pasa de opacidad 0 a 1 en 0.1 s sine.out,
 * con un paso de min(0.045 s, (5 s − 0.1 s) / letras) entre letras; el cursor
 * se desvanece 0.3 s después de la última letra, en 0.2 s.
 */
const TYPE = { letter: 0.1, maxStep: 0.045, total: 5, caretDelay: 0.3, caretFade: 0.2 } as const;

type TypewriterProps = {
  text: string;
  className?: string;
  /** Retraso en segundos antes de empezar a escribir. */
  delay?: number;
};

/**
 * Texto en máquina de escribir que se escribe letra por letra al entrar en
 * pantalla. Sin JS o con movimiento reducido se ve completo.
 */
export function Typewriter({ text, className, delay = 0 }: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.typed = "true";
      return;
    }
    const letters = Array.from(el.querySelectorAll<HTMLElement>(".typewriter__letter"));
    const caret = el.querySelector<HTMLElement>(".typewriter__caret");
    const step = Math.min(TYPE.maxStep, (TYPE.total - TYPE.letter) / Math.max(letters.length, 1));
    let timeline: gsap.core.Timeline | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.dataset.typed = "true";
        timeline = gsap.timeline({ delay });
        timeline.set(caret, { opacity: 1 });
        letters.forEach((letter, i) => {
          // El cursor salta detrás de cada letra a medida que aparece.
          timeline!.call(
            () => gsap.set(caret, { x: letter.offsetLeft + letter.offsetWidth, y: letter.offsetTop }),
            [],
            i * step,
          );
          timeline!.fromTo(
            letter,
            { opacity: 0 },
            { opacity: 1, duration: TYPE.letter, ease: "sine.out", clearProps: "opacity" },
            i * step,
          );
        });
        timeline.to(caret, { opacity: 0, duration: TYPE.caretFade }, `+=${TYPE.caretDelay}`);
        // Sin dejar el cursor (invisible) desplazado: si cambia el ancho, no sobresale.
        timeline.set(caret, { clearProps: "transform" });
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, [text, delay]);

  const words = text.split(" ");
  return (
    <span ref={ref} className={["typewriter", className].filter(Boolean).join(" ")} aria-label={text}>
      <span className="typewriter__caret" aria-hidden="true" />
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? " " : null}
          <span className="typewriter__word" aria-hidden="true">
            {Array.from(word).map((char, c) => (
              <span key={c} className="typewriter__letter">
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
