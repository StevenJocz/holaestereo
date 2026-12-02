import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getPost } from "@/lib/content";
import { extractVideo } from "@/lib/video";
import "@/ui/gallery/gallery.css";
import "@/ui/videos/videos.css";

export const dynamic = "force-dynamic";

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(await getDb(), "videos", slug);
  if (!post) notFound();
  const video = extractVideo(post.contentHtml);
  const copy = video ? post.contentHtml.replace(/<iframe[\s\S]*?<\/iframe>/gi, "").replace(/<video[\s\S]*?<\/video>/gi, "").trim() : post.contentHtml;
  return <article className="gallery-detail video-detail"><header className="gallery-detail__header"><Link href="/videos">← Volver a videos</Link><p>VIDEOS DE HOLA ESTÉREO</p><h1>{post.title}</h1><time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time></header>
    <div className="video-detail__main">{video?.kind === "youtube" ? <div className="video-detail__frame"><iframe src={video.url} title={post.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : video?.kind === "file" ? <video className="video-detail__file" controls preload="metadata" src={video.url}>Tu navegador no puede reproducir este video.</video> : <div className="video-detail__fallback"><p>{video?.kind === "social" ? "Este video se encuentra en una red social." : "El video no está disponible directamente en esta publicación."}</p>{video && <a href={video.url} target="_blank" rel="noopener noreferrer">Ver video ↗</a>}</div>}
      {copy && <div className="video-detail__copy" dangerouslySetInnerHTML={{ __html: copy }} />}
    </div></article>;
}
