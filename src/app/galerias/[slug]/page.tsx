/* eslint-disable @next/next/no-img-element -- Las fotos son medios migrados en /media. */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getPost } from "@/lib/content";
import "@/ui/gallery/gallery.css";

export const dynamic = "force-dynamic";

export default async function GalleryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(await getDb(), "galerias", slug);
  if (!post) notFound();
  const content = post.contentHtml.replace(/\[post_gallery\]/g, "");
  return <article className="gallery-detail"><header className="gallery-detail__header"><Link href="/galerias">← Volver a galerías</Link><p>RECUERDOS DE HOLA ESTÉREO</p><h1>{post.title}</h1><time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time></header>{post.imagePath && <div className="gallery-detail__cover"><img src={post.imagePath} alt="" /></div>}<div className="gallery-detail__content" dangerouslySetInnerHTML={{ __html: content }} /></article>;
}
