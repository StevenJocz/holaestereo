"use client";

import { useEffect, useRef } from "react";

/**
 * Texto en una sola línea que ocupa exactamente el ancho de su contenedor
 * (como el nombre gigante del pie de la referencia). Sin JS queda con el
 * tamaño de reserva del CSS.
 */
export function FitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const fit = () => {
      el.style.fontSize = "100px";
      const natural = el.scrollWidth;
      if (natural === 0) return;
      el.style.fontSize = `${(100 * parent.clientWidth) / natural}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    if (document.fonts?.ready) void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [text]);

  return (
    <p ref={ref} className={["fit-text", className].filter(Boolean).join(" ")}>
      {text}
    </p>
  );
}
