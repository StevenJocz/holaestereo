import type { CSSProperties } from "react";

/*
 * Dibujo lineal del fondo del hero: el Puente de Occidente y la basílica
 * catedral de Santa Fe de Antioquia sobre dos líneas onduladas (el Cauca y
 * la orilla), con las lomas de la cordillera occidental al fondo. Trazo fino
 * y único, sin rellenos, al estilo de las ilustraciones de líneas que mandó
 * el dueño. Dibujado a mano mirando fotos del puente y de la basílica; no
 * lleva ninguna imagen. Lienzo de 1600 × 900; ver hero-art.css para la
 * animación de dibujo y la escena en móvil.
 */

type Pt = readonly [number, number];

const r = (n: number) => Math.round(n * 10) / 10;
const pt = ([x, y]: Pt) => `${r(x)} ${r(y)}`;

/** Curva suave que pasa por todos los puntos (Catmull-Rom convertido a Bézier). */
function smooth(pts: readonly Pt[]): string {
  let d = `M${pt(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}

/** Círculo como trazo (dos arcos), para poder dibujarlo con stroke-dashoffset. */
const ring = (cx: number, cy: number, rad: number) =>
  `M${r(cx - rad)} ${r(cy)}A${rad} ${rad} 0 1 1 ${r(cx + rad)} ${r(cy)}A${rad} ${rad} 0 1 1 ${r(cx - rad)} ${r(cy)}`;

/** Puerta o vano con arco de medio punto, apoyado en `base`. */
const arch = (cx: number, base: number, w: number, h: number) =>
  `M${r(cx - w / 2)} ${base}V${r(base - h + w / 2)}A${w / 2} ${w / 2} 0 0 1 ${r(cx + w / 2)} ${r(base - h + w / 2)}V${base}`;

/* ---------- Orilla y río: las dos líneas onduladas de la escena ---------- */

const GROUND = 700; // cresta donde se apoyan las torres y la iglesia
const SHORE: Pt[] = [
  [-60, 716],
  [138, GROUND],
  [300, 722],
  [462, GROUND],
  [800, 720],
  [1100, 706],
  [1290, GROUND - 2],
  [1660, 716],
];
const SHORE_LOW: Pt[] = [
  [-60, 734],
  [170, 716],
  [330, 740],
  [500, 717],
  [840, 736],
  [1130, 722],
  [1330, 714],
  [1660, 732],
];

/** Ondas cortas del Cauca bajo el puente; derivan despacio (ver CSS). */
function ripple(x: number, y: number, len: number, amp: number): string {
  const step = len / 4;
  return `M${x} ${y}q${r(step / 2)} ${-amp} ${r(step)} 0t${r(step)} 0t${r(step)} 0t${r(step)} 0`;
}

/* ---------- Puente de Occidente ---------- */

const TOWERS = [260, 820] as const;
const DECK = GROUND - 42; // tablero: pasa por el portal de las bases de ladrillo
const CABLE_TOP = GROUND - 232; // donde los cables salen del cono blanco

function tower(cx: number): string[] {
  const b = GROUND;
  return [
    // base de ladrillo con portal en arco
    `M${cx - 32} ${b}V${b - 92}H${cx + 32}V${b}`,
    arch(cx, b, 28, 66),
    `M${cx - 38} ${b - 92}H${cx + 38}`,
    // cono blanco y su caperuza con remate
    `M${cx - 28} ${b - 92}L${cx - 8} ${b - 250}H${cx + 8}L${cx + 28} ${b - 92}`,
    `M${cx - 16} ${b - 250}L${cx} ${b - 272}L${cx + 16} ${b - 250}M${cx} ${b - 272}V${b - 282}`,
  ];
}

/** Cable colgante entre las torres: parábola con el vértice `sag` por encima del tablero. */
function cable(attach: number, sag: number) {
  const [x0, x1] = TOWERS;
  const ctrl = 2 * (DECK - sag) - attach;
  const at = (t: number) => (1 - t) ** 2 * attach + 2 * t * (1 - t) * ctrl + t ** 2 * attach;
  return { d: `M${x0} ${attach}Q${(x0 + x1) / 2} ${ctrl} ${x1} ${attach}`, at };
}

const MAIN_CABLE = cable(CABLE_TOP, 12);
const SECOND_CABLE = cable(CABLE_TOP + 14, 5);

/** Péndolas: unas pocas, del cable al tablero. */
const HANGERS = [0.18, 0.3, 0.42, 0.58, 0.7, 0.82].map((t) => {
  const x = TOWERS[0] + t * (TOWERS[1] - TOWERS[0]);
  return `M${r(x)} ${r(MAIN_CABLE.at(t))}V${DECK}`;
});

const BRIDGE: string[] = [
  ...tower(TOWERS[0]),
  ...tower(TOWERS[1]),
  MAIN_CABLE.d,
  SECOND_CABLE.d,
  // tirantes de retención hacia los anclajes en la orilla
  `M${TOWERS[0]} ${CABLE_TOP}Q${TOWERS[0] - 78} ${GROUND - 110} ${TOWERS[0] - 128} ${GROUND + 12}`,
  `M${TOWERS[1]} ${CABLE_TOP}Q${TOWERS[1] + 78} ${GROUND - 110} ${TOWERS[1] + 128} ${GROUND + 12}`,
  // tablero: dos líneas, como las de la orilla
  `M${TOWERS[0] - 96} ${DECK}H${TOWERS[1] + 96}`,
  `M${TOWERS[0] - 96} ${DECK + 10}H${TOWERS[1] + 96}`,
  ...HANGERS,
];

/* ---------- Basílica catedral ---------- */

const CHURCH = 1330; // eje de la fachada
const TOWER_X = 1182; // eje del campanario, a la izquierda como en la plaza

function basilica(): string[] {
  const b = GROUND - 2;
  const c = CHURCH;
  const t = TOWER_X;
  return [
    // cuerpo bajo de la fachada y cornisa
    `M${c - 110} ${b}V${b - 150}H${c + 110}V${b}`,
    `M${c - 118} ${b - 150}H${c + 118}`,
    // tres puertas con arco
    arch(c, b, 36, 74),
    arch(c - 68, b, 26, 56),
    arch(c + 68, b, 26, 56),
    // cuerpo alto con volutas, óculo y frontón
    `M${c - 94} ${b - 150}C${c - 94} ${b - 172} ${c - 68} ${b - 168} ${c - 68} ${b - 192}V${b - 226}H${c + 68}V${b - 192}C${c + 68} ${b - 168} ${c + 94} ${b - 172} ${c + 94} ${b - 150}`,
    ring(c, b - 194, 15),
    `M${c - 78} ${b - 226}L${c} ${b - 276}L${c + 78} ${b - 226}`,
    `M${c} ${b - 276}V${b - 298}M${c - 7} ${b - 290}H${c + 7}`,
    // campanario: cuerpo de piedra, reloj, campanario y cono
    `M${t - 32} ${b}V${b - 150}M${t + 32} ${b - 150}V${b}`,
    `M${t - 36} ${b - 150}H${t + 36}`,
    ring(t, b - 178, 10),
    `M${t} ${b - 178}V${b - 185}M${t} ${b - 178}L${t + 5} ${b - 176}`,
    `M${t - 28} ${b - 150}V${b - 266}M${t + 28} ${b - 150}V${b - 266}M${t - 32} ${b - 206}H${t + 32}`,
    arch(t, b - 212, 22, 44),
    `M${t - 34} ${b - 266}H${t + 34}`,
    `M${t - 30} ${b - 266}L${t} ${b - 334}L${t + 30} ${b - 266}`,
    `M${t} ${b - 334}V${b - 356}M${t - 6} ${b - 349}H${t + 6}`,
  ];
}

const CHURCH_STROKES = basilica();
/** Brillo del óculo, como el reflejo de las frutas de la referencia. */
const OCULUS_SHINE = `M${CHURCH - 9} ${GROUND - 190}A10 10 0 0 1 ${CHURCH - 3} ${GROUND - 203}`;
/** Banderín del campanario: el único trazo en rojo. */
const PENNANT = `M${TOWER_X} ${GROUND - 354}C${TOWER_X + 9} ${GROUND - 360} ${TOWER_X + 16} ${GROUND - 352} ${TOWER_X + 24} ${GROUND - 356}C${TOWER_X + 17} ${GROUND - 346} ${TOWER_X + 8} ${GROUND - 349} ${TOWER_X} ${GROUND - 343}`;

/* ---------- Toques ligeros: palma de la ribera y casa de teja con balcón ---------- */

function palm(x: number, base: number, h: number): string[] {
  const top: Pt = [x - 8, base - h];
  const frond = (dx: number, dy: number) =>
    `M${pt(top)}C${r(top[0] + dx * 0.35)} ${r(top[1] - 12)} ${r(top[0] + dx * 0.8)} ${r(top[1] - 6)} ${r(top[0] + dx)} ${r(top[1] + dy)}`;
  return [
    `M${x} ${base}Q${x + 4} ${r(base - h * 0.6)} ${pt(top)}`,
    frond(-42, 22),
    frond(-24, 30),
    frond(40, 18),
    frond(22, 32),
    frond(10, -12),
  ];
}

const HOUSE_X = 1470;
const HOUSE: string[] = [
  // alero y cubierta de teja
  `M${HOUSE_X - 8} ${GROUND - 104}L${HOUSE_X + 26} ${GROUND - 138}H${HOUSE_X + 200}`,
  `M${HOUSE_X - 8} ${GROUND - 104}H${HOUSE_X + 200}`,
  [0, 1, 2, 3, 4]
    .map((i) => `M${HOUSE_X + 30 + i * 26} ${GROUND - 134}l-8 26`)
    .join(""),
  // muro y balcón de madera
  `M${HOUSE_X} ${GROUND - 104}V${GROUND - 4}`,
  `M${HOUSE_X + 6} ${GROUND - 60}H${HOUSE_X + 200}M${HOUSE_X + 6} ${GROUND - 42}H${HOUSE_X + 200}`,
  [0, 1, 2, 3, 4, 5].map((i) => `M${HOUSE_X + 24 + i * 30} ${GROUND - 60}v18`).join(""),
];

/* ---------- Relieve: lomas de la cordillera occidental ---------- */

const PEAKS = [
  [180, 120, 260],
  [560, 170, 300],
  [980, 110, 240],
  [1380, 160, 280],
] as const;
const height = (x: number) => PEAKS.reduce((h, [c, a, w]) => h + a * Math.exp(-(((x - c) / w) ** 2)), 0);
const CONTOURS = [0, 1, 2, 3].map((k) => {
  const pts: Pt[] = [];
  for (let x = -60; x <= 1660; x += 80) pts.push([x, 300 + k * 26 - height(x) * (1 - k * 0.22)]);
  return smooth(pts);
});

/* ---------- Componente ---------- */

/**
 * Cada figura se dibuja a su escala propia con la base en la orilla (y = 700)
 * y se coloca reducida sobre la línea ondulada: `cx` de la figura va a `x`.
 */
const place = (cx: number, x: number, s: number) => `translate(${r(x - cx * s)} ${r(GROUND - GROUND * s)}) scale(${s})`;

function Strokes({ list, from = 0 }: { list: readonly string[]; from?: number }) {
  return list.map((d, i) => <path key={i} d={d} pathLength={1} style={{ "--i": from + i } as CSSProperties} />);
}

/** Fondo de líneas del hero (decorativo). Va detrás del nombre, dentro del panel azul. */
export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <g data-motif="relieve">
        <Strokes list={CONTOURS} />
      </g>
      <g className="hero-art__scene">
        <g data-motif="rio">
          <Strokes list={[smooth(SHORE), smooth(SHORE_LOW)]} />
          <g className="hero-art__river">
            <Strokes list={[ripple(200, 748, 90, 3), ripple(300, 757, 70, 3), ripple(860, 750, 80, 3)]} from={2} />
          </g>
        </g>
        <g data-motif="puente">
          <g transform={place(540, 300, 0.58)}>
            <Strokes list={BRIDGE} />
          </g>
        </g>
        <g data-motif="iglesia">
          <g transform={place(1300, 1290, 0.52)}>
            <Strokes list={[...CHURCH_STROKES, OCULUS_SHINE, ...HOUSE]} />
            <g className="hero-art__accent">
              <Strokes list={[PENNANT]} from={CHURCH_STROKES.length + 1 + HOUSE.length} />
            </g>
          </g>
        </g>
        <g data-motif="ribera">
          <Strokes list={palm(1110, 707, 90)} />
        </g>
      </g>
    </svg>
  );
}
