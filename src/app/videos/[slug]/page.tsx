import Link from "next/link";
import { notFound } from "next/navigation";
import { getVideo } from "@/lib/news";
import "@/ui/gallery/gallery.css";
import "@/ui/videos/videos.css";

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post;
  try { post = await getVideo(slug); } catch { return <div className="gallery-page gallery-notice gallery-error">No pudimos cargar esta publicación. Inténtalo de nuevo más tarde.</div>; }
  if (!post) notFound();
  return <article className="gallery-detail video-detail"><header className="gallery-detail__header"><Link href="/videos">← Volver a videos</Link><p>VIDEOS DE HOLA ESTÉREO</p><h1>{post.title}</h1><time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time></header>
    <div className="video-detail__main">{post.video?.kind === "youtube" ? <div className="video-detail__frame"><iframe src={post.video.url} title={post.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : post.video?.kind === "file" ? <video className="video-detail__file" controls preload="metadata" src={post.video.url}>Tu navegador no puede reproducir este video.</video> : <div className="video-detail__fallback"><p>{post.video?.kind === "social" ? "Este video se encuentra en una red social." : "El video no está disponible directamente en esta publicación."}</p><a href={post.video?.url ?? post.originalUrl} target="_blank" rel="noopener noreferrer">Ver publicación original ↗</a></div>}
      {post.content && <div className="video-detail__copy" dangerouslySetInnerHTML={{ __html: post.content }} />}
      <a className="video-detail__original" href={post.originalUrl} target="_blank" rel="noopener noreferrer">Ver publicación original ↗</a>
    </div></article>;
}
