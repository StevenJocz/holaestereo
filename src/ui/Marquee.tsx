"use client";

import { useEffect, useRef, useState } from "react";

type MarqueeProps = {
  items: string[];
  /**
   * Velocidad en px/s con la letra de escritorio (12.8rem = 128 px a 1440).
   * Escala con el tamaño real de la letra, como en la referencia (236 px/s a
   * 1440, ~125 px/s a 375). Por defecto 236.
   */
  speed?: number;
  /** Desplaza hacia la derecha (la banda amarilla de la referencia). */
  reverse?: boolean;
  /** Variantes: `marquee--blue` (azul, texto blanco, +1°). Por defecto: rojo, texto blanco, −1°. */
  className?: string;
};

const REFERENCE_FONT_PX = 128;
const MIN_ITEMS_PER_GROUP = 8;

/**
 * Banda con texto que se desplaza sin fin. La pista lleva dos grupos idénticos
 * y una animación CSS de 0 a −50 %; aquí solo se calcula la duración para
 * que la velocidad en px/s sea la pedida, y se pausa fuera de pantalla.
 */
export function Marquee({ items, speed = 236, reverse = false, className }: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(() => Math.max(1, Math.ceil(MIN_ITEMS_PER_GROUP / Math.max(items.length, 1))));

  useEffect(() => {
    const root = rootRef.current;
    const group = groupRef.current;
    if (!root || !group) return;

    const measure = () => {
      const width = group.offsetWidth;
      if (width === 0) return;
      // El grupo debe cubrir al menos el ancho de la banda para que no se vea el hueco.
      if (width < root.clientWidth * 1.2) {
        setCopies((c) => c * 2);
        return;
      }
      const fontPx = parseFloat(getComputedStyle(group).fontSize) || REFERENCE_FONT_PX;
      const pxPerSecond = speed * (fontPx / REFERENCE_FONT_PX);
      root.style.setProperty("--marquee-duration", `${(width / pxPerSecond).toFixed(2)}s`);
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(group);
    if (document.fonts?.ready) void document.fonts.ready.then(measure);

    const visibility = new IntersectionObserver(([entry]) => {
      root.dataset.paused = entry.isIntersecting ? "false" : "true";
    });
    visibility.observe(root);

    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, [speed, copies]);

  const sequence = Array.from({ length: copies }, () => items).flat();

  return (
    <div
      ref={rootRef}
      className={["marquee", className].filter(Boolean).join(" ")}
      data-reverse={reverse ? "true" : undefined}
      role="marquee"
      aria-label={items.join(" · ")}
    >
      <div className="marquee__band">
        <div className="marquee__track">
          {[0, 1].map((g) => (
            <div key={g} ref={g === 0 ? groupRef : undefined} className="marquee__group" aria-hidden="true">
              {sequence.map((item, i) => (
                <span key={i} className="marquee__item">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
