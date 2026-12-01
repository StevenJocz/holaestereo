"use client";

import { useEffect, type RefObject } from "react";

/**
 * Anton es ~1.65 veces más ancha que la Druk Condensed de la referencia, así
 * que una palabra larga (ENTRETENIMIENTO) puede no caber con el tamaño de la
 * referencia. Esto reduce la letra lo justo para que la palabra más ancha
 * quepa en su caja; si ya cabe, deja el tamaño del CSS.
 *
 * Con varios elementos (`selector`), todos reciben el mismo tamaño: el que
 * hace caber la palabra más ancha del grupo, para que la lista se vea pareja.
 */
export function fitWords(elements: HTMLElement[]) {
  if (elements.length === 0) return;
  for (const el of elements) el.style.fontSize = "";

  let ratio = 1;
  for (const el of elements) {
    // Un ancestro con `data-fit-box` marca el ancho disponible cuando el elemento mide lo que su texto.
    const boxEl = el.closest<HTMLElement>("[data-fit-box]") ?? el;
    const style = getComputedStyle(boxEl);
    const box = boxEl.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (box <= 0) return;
    const words = el.querySelectorAll<HTMLElement>(".split__word, [data-fit-word]");
    const targets = words.length > 0 ? Array.from(words) : [el];
    for (const word of targets) {
      // offsetWidth ignora transformaciones (las letras pueden estar en scaleY 0).
      const width = word === el ? el.scrollWidth : word.offsetWidth;
      if (width > box) ratio = Math.min(ratio, box / width);
    }
  }
  if (ratio >= 1) return;

  const base = parseFloat(getComputedStyle(elements[0]).fontSize);
  // Un pelo menos para que el redondeo de subpíxeles no la deje rozando el borde.
  const size = `${Math.floor(base * ratio * 0.99 * 100) / 100}px`;
  for (const el of elements) el.style.fontSize = size;
}

/**
 * Ajusta (con `fitWords`) el elemento de `ref`, o, si se da `selector`, todos
 * sus descendientes que coincidan, al montar, al cambiar de tamaño y cuando
 * cargan las fuentes.
 */
export function useFitWords(ref: RefObject<HTMLElement | null>, selector?: string, enabled = true) {
  useEffect(() => {
    const root = ref.current;
    if (!root || !enabled) return;
    const targets = () =>
      selector ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : [root];

    let frame = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitWords(targets()));
    };

    fitWords(targets());
    // Se observa el contenedor: el ancho disponible cambia con el viewport, no con la letra.
    const observer = new ResizeObserver(run);
    observer.observe(selector ? root : (root.parentElement ?? root));
    if (document.fonts?.ready) void document.fonts.ready.then(run);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [ref, selector, enabled]);
}
