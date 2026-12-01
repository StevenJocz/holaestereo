"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label, summary';
/** Medidas de la referencia: seguimiento 0.25 s expo.out, punto de 10 px, esquinas a 7 px del elemento. */
const FOLLOW = 0.25;
const SNAP = 0.3;
const DOT_IDLE_SCALE = 0.1;
const GAP = 7;
const CORNERS = [
  { key: "tl", idleX: -34, idleY: -21.5, wobble: -3 },
  { key: "tr", idleX: 34, idleY: -21.5, wobble: 2 },
  { key: "bl", idleX: -34, idleY: 21.5, wobble: 4 },
  { key: "br", idleX: 34, idleY: 21.5, wobble: -2 },
] as const;
const CORNER_SIZE = 8;

/**
 * Cursor de la referencia: un punto rojo que sigue al puntero y, sobre enlaces
 * y botones, cuatro esquinas que encierran el elemento. Solo con ratón fino y
 * sin movimiento reducido; el cursor nativo se mantiene.
 */
export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || !fine.matches || reduced.matches) return;

    const dot = root.querySelector<HTMLElement>(".cursor__dot")!;
    const corners = Array.from(root.querySelectorAll<HTMLElement>(".cursor__corner"));

    gsap.set(dot, { xPercent: -50, yPercent: -50, scale: DOT_IDLE_SCALE });
    const dotX = gsap.quickTo(dot, "x", { duration: FOLLOW, ease: "expo.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: FOLLOW, ease: "expo.out" });
    const cornerX = corners.map((c) => gsap.quickTo(c, "x", { duration: FOLLOW, ease: "expo.out" }));
    const cornerY = corners.map((c) => gsap.quickTo(c, "y", { duration: FOLLOW, ease: "expo.out" }));

    let target: Element | null = null;
    let pointer = { x: 0, y: 0 };
    let shown = false;

    const place = () => {
      if (target) {
        const r = target.getBoundingClientRect();
        const xs = [r.left - GAP, r.right + GAP - CORNER_SIZE, r.left - GAP, r.right + GAP - CORNER_SIZE];
        const ys = [r.top - GAP, r.top - GAP, r.bottom + GAP - CORNER_SIZE, r.bottom + GAP - CORNER_SIZE];
        corners.forEach((_, i) => {
          cornerX[i](xs[i]);
          cornerY[i](ys[i]);
        });
      } else {
        CORNERS.forEach((c, i) => {
          cornerX[i](pointer.x + c.idleX - CORNER_SIZE / 2);
          cornerY[i](pointer.y + c.idleY - CORNER_SIZE / 2);
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      if (!shown) {
        shown = true;
        gsap.set(dot, { x: pointer.x, y: pointer.y });
        gsap.to(dot, { opacity: 1, duration: SNAP });
      }
      dotX(pointer.x);
      dotY(pointer.y);
      place();
    };

    const onOver = (e: PointerEvent) => {
      const next = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      if (next === target) return;
      target = next;
      if (target) {
        gsap.to(dot, { scale: 0, duration: SNAP, ease: "expo.out", overwrite: "auto" });
        corners.forEach((c, i) =>
          gsap.to(c, { opacity: 1, rotate: CORNERS[i].wobble, duration: SNAP, ease: "expo.out", overwrite: "auto" }),
        );
      } else {
        gsap.to(dot, { scale: DOT_IDLE_SCALE, duration: SNAP, ease: "expo.out", overwrite: "auto" });
        gsap.to(corners, { opacity: 0, rotate: 0, duration: SNAP, ease: "expo.out", overwrite: "auto" });
      }
      place();
    };

    const onLeave = () => {
      shown = false;
      target = null;
      gsap.to([dot, ...corners], { opacity: 0, duration: SNAP });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", place, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", place);
      gsap.killTweensOf([dot, ...corners]);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      {CORNERS.map((c) => (
        <span key={c.key} className={`cursor__corner cursor__corner--${c.key}`} />
      ))}
      <span className="cursor__dot" />
    </div>
  );
}
