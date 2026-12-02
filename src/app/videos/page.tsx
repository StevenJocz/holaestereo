/* eslint-disable @next/next/no-img-element -- Las portadas pertenecen al archivo de la emisora. */
import Link from "next/link";
import type { Metadata } from "next";
import { getVideos } from "@/lib/news";
import "@/ui/gallery/gallery.css";
import "@/ui/videos/videos.css";

export const metadata: Metadata = { title: "Videos | Hola Estéreo", description: "Videos y momentos de Hola Estéreo." };
const date = new Intl.DateTimeFormat("es-CO", { year: "numeric", month: "long", timeZone: "America/Bogota" });

export default async function VideosPage() {
  let result;
  try { result = await getVideos(); } catch { result = null; }
  return <div className="gallery-page videos-page">
    <header className="videos-hero"><p>HOLA ESTÉREO · 106.7 FM</p><h1>Dale play<span>.</span><br />Vívelo otra vez.</h1><div className="videos-hero__bottom"><p>Música, encuentros y momentos para compartir.</p><span aria-hidden="true">▶</span></div></header>
    <section className="gallery-collection"><div className="gallery-collection__heading"><div><p>EN IMÁGENES Y SONIDO</p><h2>Videos<span>.</span></h2></div><span>HISTORIAS QUE<br />SE VIVEN CONTIGO</span></div>
      {!result ? <p className="gallery-notice">No pudimos cargar los videos. Inténtalo de nuevo más tarde.</p> : result.posts.length === 0 ? <p className="gallery-notice">Aún no hay videos publicados.</p> : <div className="gallery-grid videos-grid">{result.posts.map((post, index) => <article className={`gallery-card${index === 0 ? " gallery-card--feature" : ""}`} key={post.id}><Link href={post.linkPath}><div className="gallery-card__image">{post.imagePath ? <img src={post.imagePath} alt="" loading={index === 0 ? "eager" : "lazy"} /> : <span>Hola Estéreo</span>}<span className="videos-card__play" aria-hidden="true">▶</span></div><div className="gallery-card__info"><time dateTime={post.publishedAt.toISOString()}>{date.format(post.publishedAt)}</time><h3>{post.title}</h3><span>Ver publicación</span></div></Link></article>)}</div>}
    </section>
  </div>;
}
