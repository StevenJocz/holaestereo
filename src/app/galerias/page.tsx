/* eslint-disable @next/next/no-img-element -- Gallery photographs come from the station's WordPress site. */
import Link from "next/link";
import type { Metadata } from "next";
import { getGalleries } from "@/lib/news";
import "@/ui/gallery/gallery.css";

export const metadata: Metadata = { title: "Galerías | Hola Estéreo", description: "Los momentos que compartimos en Hola Estéreo." };
const date = new Intl.DateTimeFormat("es-CO", { year: "numeric", month: "long", timeZone: "America/Bogota" });

export default async function GalleriesPage() {
  let result;
  try { result = await getGalleries(); } catch { result = null; }
  return <div className="gallery-page">
    <header className="gallery-hero"><div className="gallery-hero__inner"><p>HOLA ESTÉREO · 106.7 FM</p><h1>Momentos<br/><span>que nos unen.</span></h1><div className="gallery-hero__bottom"><p>Las historias, las fiestas y la gente que hacen parte de nuestra emisora.</p><span aria-hidden="true">✳</span></div></div></header>
    <section className="gallery-collection"><div className="gallery-collection__heading"><div><p>ASÍ SE VIVE HOLA ESTÉREO</p><h2>Galerías<span>.</span></h2></div><span>FOTOS Y RECUERDOS<br/>DEL OCCIDENTE ANTIOQUEÑO</span></div>
      {!result ? <p className="gallery-notice">No pudimos cargar las galerías. Inténtalo de nuevo más tarde.</p> : result.posts.length === 0 ? <p className="gallery-notice">Aún no hay galerías publicadas.</p> : <div className="gallery-grid">{result.posts.map((post, index) => <article className={`gallery-card${index === 0 ? " gallery-card--feature" : ""}`} key={post.id}><Link href={post.linkPath}><div className="gallery-card__image">{post.imagePath ? <img src={post.imagePath} alt="" loading={index === 0 ? "eager" : "lazy"} /> : <span>Hola Estéreo</span>}<span className="gallery-card__arrow" aria-hidden="true">↗</span></div><div className="gallery-card__info"><time dateTime={post.publishedAt.toISOString()}>{date.format(post.publishedAt)}</time><h3>{post.title}</h3><span>Ver galería</span></div></Link></article>)}</div>}
    </section>
  </div>;
}
