/**
 * Contenido de muestra para la portada (solo Fase 1). La Fase 2 lo reemplaza
 * por las consultas de `content.ts` contra la base de datos.
 *
 * Títulos, fechas e imágenes tomados de
 * https://www.holaestereo.com/wp-json/wp/v2/posts?per_page=6&_embed (2026-12-01).
 * `imagePath` apunta a la imagen destacada remota solo en esta muestra.
 */
import type { PostCard } from "./types";

/** Las 5 categorías del menú de noticias (`NAV_CATEGORIES` en la Fase 2), en ese orden. */
export const SAMPLE_CATEGORIES: { slug: string; name: string }[] = [
  { slug: "judiciales", name: "Judiciales" },
  { slug: "deportes", name: "Deportes" },
  { slug: "entretenimiento", name: "Entretenimiento" },
  { slug: "musica", name: "Música" },
  { slug: "tecnologia", name: "Tecnología" },
];

const UPLOADS = "https://www.holaestereo.com/wp-content/uploads/2026/10";

function post(
  categorySlug: string,
  categoryName: string,
  slug: string,
  title: string,
  excerpt: string,
  publishedAt: string,
  image: string,
): PostCard {
  return {
    title,
    slug,
    linkPath: `/${categorySlug}/${slug}`,
    categorySlug,
    categoryName,
    excerpt,
    // Hora de Colombia (UTC−5), como la publica WordPress.
    publishedAt: new Date(`${publishedAt}-05:00`),
    imagePath: `${UPLOADS}/${image}`,
  };
}

export const SAMPLE_POSTS: PostCard[] = [
  post(
    "judiciales",
    "Judiciales",
    "joven-fue-asesinado-a-tiros-en-medellin-en-su-casa-hallaron-elementos-para-procesar-tusi",
    "Joven fue asesinado a tiros en Medellín: en su casa hallaron elementos para procesar tusi",
    "Un joven de 20 años fue hallado sin vida con varios impactos de arma de fuego en una vivienda del barrio Moscú No. 2, en la comuna 1 Popular, nororiente de Medellín.",
    "2026-10-03T16:56:20",
    "ttusi-en-forma-de-osos-1200x675-1.webp",
  ),
  post(
    "judiciales",
    "Judiciales",
    "por-el-desalojo-de-manrique-medellin-ya-tumbaron-20-viviendas-que-pasa-con-las-familias-afectadas",
    "Por el desalojo de Manrique, Medellín, ya tumbaron 20 viviendas: ¿qué pasa con las familias afectadas?",
    "Las propiedades fueron derribadas por el alto peligro que generan las quebradas La Máquina y La Mansión.",
    "2026-10-03T16:49:29",
    "desalojo-2_51792672_20261002194149.webp",
  ),
  post(
    "judiciales",
    "Judiciales",
    "asi-fue-la-emotiva-despedida-del-peloton-a-nairo-quintana-en-su-ultima-carrera-del-giro-de-emilia",
    "Así fue la emotiva despedida del pelotón a Nairo Quintana en su última carrera del Giro de Emilia",
    "Fueron 17 temporadas de Nairo Quintana, en las que además de ganar el Giro de Italia en 2014 y la Vuelta a España de 2016, fue segundo en el Tour de Francia en 2013 y 2015.",
    "2026-10-03T16:41:43",
    "nairodespedida_51793348_20261003084355.webp",
  ),
  post(
    "musica",
    "Música",
    "hagale-pues-parce-bts-sorprendio-con-palabras-colombianas-durante-su-primer-concierto-en-bogota",
    "¡Hágale pues, parce! BTS sorprendió con palabras colombianas durante su primer concierto en Bogotá",
    "Los integrantes de la banda surcoreana utilizaron expresiones propias del español colombiano durante su primer concierto en el estadio El Campín.",
    "2026-10-03T16:36:50",
    "whatsapp-image-2026-10-02-at-10-01-5_51793438_20261003092750.webp",
  ),
  post(
    "judiciales",
    "Judiciales",
    "asistentes-a-corralejas-en-sabanalarga-prendieron-fuego-a-los-cuernos-de-un-toro",
    "Asistentes a corralejas en Sabanalarga prendieron fuego a los cuernos de un toro",
    "En redes sociales se hizo viral un episodio ocurrido en el municipio de Sabanalarga, Atlántico, que generó rechazo e indignación.",
    "2026-10-03T16:28:30",
    "descarga-1.webp",
  ),
  post(
    "musica",
    "Música",
    "pipe-bueno-destapa-la-advertencia-que-recibio-tras-muerte-de-yeison-jimenez-mijito-pilas",
    "Pipe Bueno destapa la advertencia que recibió tras muerte de Yeison Jiménez: “Mijito, pilas”",
    "Pipe Bueno compartió públicamente una de las vivencias más impactantes que ha experimentado recientemente, luego de la muerte de Yeison Jiménez.",
    "2026-10-03T16:24:56",
    "descarga.webp",
  ),
];

/**
 * La página https://www.holaestereo.com/quienes-somos/ no tiene cuerpo (el
 * contenido está vacío en WordPress); el único texto propio es su descripción,
 * que se usa aquí con la ortografía corregida.
 */
export const SAMPLE_ABOUT =
  "Hola Estereo en vivo, Alegre y Popular, desde Santa Fe de Antioquia, Colombia, con la mejor música para todo el oriente antioqueño: tu emisora favorita.";
