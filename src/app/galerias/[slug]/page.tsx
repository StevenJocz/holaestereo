/* eslint-disable @next/next/no-img-element -- Gallery photographs come from the station's WordPress site. */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGallery } from "@/lib/news";
import "@/ui/gallery/gallery.css";

export default async function GalleryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post;
  try { post = await getGallery(slug); } catch { return <div className="gallery-page gallery-notice gallery-error">No pudimos cargar esta galería. Inténtalo de nuevo más tarde.</div>; }
  if (!post) notFound();
  const content = post.content.replace(/\[post_gallery\]/g, "");
  return <article className="gallery-detail"><header className="gallery-detail__header"><Link href="/galerias">← Volver a galerías</Link><p>RECUERDOS DE HOLA ESTÉREO</p><h1>{post.title}</h1><time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time></header>{post.imagePath && <div className="gallery-detail__cover"><img src={post.imagePath} alt="" /></div>}<div className="gallery-detail__content" dangerouslySetInnerHTML={{ __html: content }} /><a className="gallery-detail__original" href={post.originalUrl}>Ver publicación original ↗</a></article>;
}
