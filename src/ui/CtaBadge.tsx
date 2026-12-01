"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";

type CtaBadgeProps = {
  href: string;
  label: string;
  /** `red` (rojo, texto blanco) o `white` (blanco, texto negro: el amarillo de la referencia). */
  variant?: "red" | "white";
  className?: string;
};

/** Medido en la referencia: el círculo escala de 0 a 1 en 0.8 s back.out(1) y luego aparece el texto. */
const ENTER = { duration: 0.8, ease: "back.out(1)", label: 0.4 } as const;

/**
 * Botón redondo de 26rem con texto en máquina de escribir girado −2.77° y un
 * subrayado a mano. En hover el fondo pasa a negro. Entra escalando al
 * aparecer en pantalla.
 */
export function CtaBadge({ href, label, variant = "red", className }: CtaBadgeProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (el) el.dataset.entered = "true";
      return;
    }
    const bg = el.querySelector(".cta-badge__bg");
    const text = el.querySelector(".cta-badge__label");
    let timeline: gsap.core.Timeline | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.dataset.entered = "true";
        timeline = gsap
          .timeline()
          .fromTo(bg, { scale: 0 }, { scale: 1, duration: ENTER.duration, ease: ENTER.ease, clearProps: "transform" })
          .fromTo(text, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out", clearProps: "opacity" }, ENTER.label);
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, []);

  const external = /^(https?:|mailto:)/.test(href);
  const classes = ["cta-badge", `cta-badge--${variant}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      <span className="cta-badge__bg" aria-hidden="true" />
      <span className="cta-badge__label">
        <span className="cta-badge__text">{label}</span>
        <svg className="cta-badge__underline" viewBox="0 0 200 16" aria-hidden="true" preserveAspectRatio="none">
          <path
            d="M3 10c30-4 62-6 96-5.5 33 .5 64 2.6 98 1.5M8 13.5c46-3 108-4 180-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </>
  );

  return external ? (
    <a
      ref={ref}
      href={href}
      className={classes}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    <Link ref={ref} href={href} className={classes}>
      {content}
    </Link>
  );
}
