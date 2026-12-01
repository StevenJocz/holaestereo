import { useId } from "react";

/*
 * Fotos recortadas con formas de Santa Fe de Antioquia en lugar de
 * rectángulos: el arco de las puertas de la basílica, un óvalo, un sello
 * postal, una torre del Puente de Occidente y el Cauca ondulado. Cada forma
 * es un clipPath en coordenadas relativas (objectBoundingBox, de 0 a 1) para
 * que escale con la foto; encima va el mismo trazo como contorno fino,
 * desplazado y algo girado, con un punto rojo, en la línea del dibujo del
 * hero. Estilos en photo-shapes.css.
 */

export type ShapeName = "arco" | "ovalo" | "sello" | "torre" | "ola";

export const SHAPES: readonly ShapeName[] = ["arco", "ovalo", "sello", "torre", "ola"];

/** Forma para la foto número `index` (0, 1, 2…), repartidas en ciclo. */
export function shapeFor(index: number): ShapeName {
  if (!Number.isInteger(index) || index < 0) {
    throw new RangeError(`shapeFor: el índice debe ser un entero mayor o igual a 0 (recibió ${index})`);
  }
  return SHAPES[index % SHAPES.length];
}

/* ---------- Trazos en la caja de 0 a 1 ---------- */

const n = (v: number) => String(Math.round(v * 10000) / 10000);

/*
 * Proporción ancho / alto de cada forma. Las curvas se calculan con ella para
 * que los círculos salgan redondos y no estirados (en objectBoundingBox una
 * unidad horizontal y una vertical miden distinto).
 */
const ASPECT: Record<ShapeName, number> = {
  arco: 3 / 4,
  ovalo: 4 / 5,
  sello: 4 / 5,
  torre: 3 / 5,
  ola: 1,
};

/** Puerta de la basílica: medio punto arriba, base recta. */
function arco(aspect: number): string {
  const ry = 0.5 * aspect;
  return `M0 1V${n(ry)}A0.5 ${n(ry)} 0 0 1 1 ${n(ry)}V1Z`;
}

function ovalo(): string {
  return "M0.5 0A0.5 0.5 0 0 1 0.5 1A0.5 0.5 0 0 1 0.5 0Z";
}

/**
 * Sello postal: la foto con el borde troquelado. Se recorre en el sentido de
 * las agujas del reloj mordiendo medios círculos hacia dentro.
 */
function sello(aspect: number): string {
  const across = 8; // perforaciones por el ancho (más una de esquina)
  const step = 1 / across;
  const down = Math.round(1 / aspect / step); // mismo paso por el alto
  const r = step * 0.32;
  const ry = r * aspect; // radio en unidades del alto
  const sy = 1 / down;
  const bite = (x: number, y: number) => `A${n(r)} ${n(ry)} 0 0 0 ${n(x)} ${n(y)}`;

  let d = "M0 0";
  for (let k = 1; k < across; k++) d += `L${n(k * step - r)} 0${bite(k * step + r, 0)}`;
  d += "L1 0";
  for (let k = 1; k < down; k++) d += `L1 ${n(k * sy - ry)}${bite(1, k * sy + ry)}`;
  d += "L1 1";
  for (let k = across - 1; k > 0; k--) d += `L${n(k * step + r)} 1${bite(k * step - r, 1)}`;
  d += "L0 1";
  for (let k = down - 1; k > 0; k--) d += `L0 ${n(k * sy + ry)}${bite(0, k * sy - ry)}`;
  return `${d}Z`;
}

/** Torre del Puente de Occidente: cuerpo recto, cornisa y remate cónico. */
function torre(): string {
  return (
    "M0 1V0.5L0.07 0.455" +
    "C0.12 0.33 0.38 0.2 0.5 0" +
    "C0.62 0.2 0.88 0.33 0.93 0.455" +
    "L1 0.5V1Z"
  );
}

/** El Cauca: esquinas de arriba redondeadas y el borde de abajo en ondas. */
function ola(aspect: number): string {
  const r = 0.09;
  const ry = r * aspect;
  const waves = 5; // medias ondas
  const w = 1 / waves;
  const crest = 0.885;
  const trough = 0.985;
  let d = `M0 ${n(ry)}A${n(r)} ${n(ry)} 0 0 1 ${n(r)} 0H${n(1 - r)}A${n(r)} ${n(ry)} 0 0 1 1 ${n(ry)}V${n(crest)}`;
  for (let k = 0; k < waves; k++) {
    const x0 = 1 - k * w;
    const x1 = x0 - w;
    const y0 = k % 2 ? trough : crest;
    const y1 = k % 2 ? crest : trough;
    d += `C${n(x0 - w * 0.4)} ${n(y0)} ${n(x1 + w * 0.4)} ${n(y1)} ${n(Math.max(0, x1))} ${n(y1)}`;
  }
  return `${d}Z`;
}

const PATHS: Record<ShapeName, string> = {
  arco: arco(ASPECT.arco),
  ovalo: ovalo(),
  sello: sello(ASPECT.sello),
  torre: torre(),
  ola: ola(ASPECT.ola),
};

type PhotoShapeProps = {
  src: string;
  alt: string;
  shape: ShapeName;
  className?: string;
};

/**
 * Foto recortada con `shape` y su contorno de línea. Sin texto alternativo es
 * decorativa y se oculta entera a los lectores de pantalla. El id del
 * clipPath sale de useId, el mismo en el servidor y en el cliente.
 */
export function PhotoShape({ src, alt, shape, className }: PhotoShapeProps) {
  const clipId = `photo-shape${useId()}`;
  const d = PATHS[shape];

  return (
    <span
      className={`photo-shape photo-shape--${shape}${className ? ` ${className}` : ""}`}
      data-shape={shape}
      aria-hidden={alt === "" ? true : undefined}
    >
      <svg className="photo-shape__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
          <path d={d} />
        </clipPath>
      </svg>
      <span className="photo-shape__clip" style={{ clipPath: `url(#${clipId})` }}>
        {/* Fotos remotas de la muestra; en la Fase 2 serán rutas locales de /media. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </span>
      <span className="photo-shape__line">
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d={d} />
        </svg>
        <span className="photo-shape__dot" />
      </span>
    </span>
  );
}
