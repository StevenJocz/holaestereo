"use client";

import { gsap } from "gsap";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

let current: Lenis | null = null;

/** Instancia activa de Lenis (null si no hay scroll suave, p. ej. con movimiento reducido). */
export function getLenis(): Lenis | null {
  return current;
}

/**
 * Scroll suave con Lenis movido por el ticker de GSAP, con las opciones por
 * defecto de Lenis (lerp 0.1), igual que el sitio de referencia.
 * Con `prefers-reduced-motion: reduce` no se activa: queda el scroll nativo.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const start = () => {
      if (lenis || reduced.matches) return;
      lenis = new Lenis({ autoRaf: false });
      current = lenis;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };

    const stop = () => {
      if (!lenis) return;
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
      current = null;
    };

    const onChange = () => (reduced.matches ? stop() : start());

    start();
    reduced.addEventListener("change", onChange);
    return () => {
      reduced.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return <>{children}</>;
}
