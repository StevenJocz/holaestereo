"use client";

import { gsap } from "gsap";
import { Fragment, useEffect, useRef } from "react";
import { useFitWords } from "./fitWords";

type SplitRevealProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Reduce la letra si alguna palabra no cabe en el ancho (ver `fitWords`). */
  fit?: boolean;
  /** Retraso en segundos al dispararse (cascada entre títulos hermanos: 0.08 s). */
  delay?: number;
};

/** Medido en la referencia: cada letra crece desde la base en 0.8 s, 0.015 s entre letras, power3.out. */
export const REVEAL = { duration: 0.8, stagger: 0.015, ease: "power3.out" } as const;

/** Parte un texto en palabras y letras (`inline-block`) para animarlas una a una. */
export function SplitChars({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? " " : null}
          <span className="split__word" aria-hidden="true">
            {Array.from(word).map((char, c) => (
              <span key={c} className="split__char">
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Anima las letras de `root` como en la referencia. Devuelve la animación. */
export function revealChars(root: Element, delay = 0) {
  return gsap.fromTo(
    root.querySelectorAll(".split__char"),
    { scaleY: 0, transformOrigin: "50% 100%" },
    {
      scaleY: 1,
      duration: REVEAL.duration,
      stagger: REVEAL.stagger,
      ease: REVEAL.ease,
      delay,
      clearProps: "transform,transformOrigin",
    },
  );
}

/**
 * Título que entra letra por letra al montarse (si ya está a la vista) o al
 * entrar en vista. Las letras se ocultan por CSS antes de pintar
 * (`html.js [data-split-reveal]`), así no hay parpadeo; sin JS o con
 * movimiento reducido, el texto se ve quieto.
 */
export function SplitReveal({ text, as: Tag = "h2", className, fit = false, delay = 0 }: SplitRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  useFitWords(ref, undefined, fit);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.revealed = "true";
      return;
    }

    let tween: gsap.core.Tween | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        tween = revealChars(el, delay);
        el.dataset.revealed = "true";
      },
      { threshold: 0, rootMargin: "0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [text, delay]);

  return (
    <Tag ref={ref} className={["split", className].filter(Boolean).join(" ")} data-split-reveal="" aria-label={text}>
      <SplitChars text={text} />
    </Tag>
  );
}
