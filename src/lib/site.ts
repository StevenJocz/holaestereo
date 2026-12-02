/** Datos fijos de la emisora y del menú, compartidos por cabecera y pie. */

export type NavLink = { label: string; href: string };

/** Grupo izquierdo del menú (junto al logo). */
export const NAV_PRIMARY: NavLink[] = [
  { label: "Noticias", href: "/noticias" },
  { label: "Galerías", href: "/galerias" },
  { label: "Videos", href: "/videos" },
];

/** Grupo derecho del menú (antes del botón «En vivo»). */
export const NAV_SECONDARY: NavLink[] = [
  { label: "Programación", href: "/programacion" },
  { label: "Quiénes somos", href: "/quienes-somos" },
  { label: "Contacto", href: "/contacto" },
];

export const NAV_ALL: NavLink[] = [...NAV_PRIMARY, ...NAV_SECONDARY];

export const STATION = {
  name: "Hola Estereo",
  frequency: "106.7 FM",
  slogan: "Alegre y Popular",
  address: "Calle 9 12-03 Segundo Piso, Barrio Barranca 2",
  city: "Santa Fe de Antioquia",
  email: "ventas1@holaestereo.com",
  whatsapp: "320 612 7633",
  whatsappUrl: "https://wa.me/573206127633",
} as const;

/**
 * Bloque «Al aire» del reproductor. Sin parrilla en la base de datos todavía,
 * muestra el lema de la emisora; la Fase 2 lo conecta con Programación.
 */
export const ON_AIR = {
  label: "Al aire",
  title: STATION.slogan,
  detail: `Desde ${STATION.city}`,
} as const;

/** Texto de «Quiénes somos» de la portada (la página de WordPress no tiene cuerpo). */
export const ABOUT_TEXT =
  "Hola Estereo en vivo, Alegre y Popular, desde Santa Fe de Antioquia, Colombia, con la mejor música para todo el oriente antioqueño: tu emisora favorita.";
