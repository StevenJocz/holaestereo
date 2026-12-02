/* eslint-disable @next/next/no-img-element -- Images are supplied by the station's WordPress site. */
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryBySlug, getArticle } from "@/lib/news";
import "@/ui/news/news.css";
export default async function Page({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  if (!categoryBySlug(category)) notFound();
  let post;
  try { post = await getArticle(slug); } catch { return <div className="news-message news-error">No pudimos cargar esta noticia. Inténtalo de nuevo más tarde.</div>; }
  if (!post || post.linkPath !== `/${category}/${slug}`) notFound();
  return <article className="article-page"><Link className="article-back" href={`/${category}`}>← Volver a {post.categoryName}</Link><p className="news-item__meta">{post.categoryName} · <time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time>{post.author ? ` · ${post.author}` : ""}</p><h1>{post.title}</h1>{post.excerpt && <p className="article-intro">{post.excerpt}</p>}{post.imagePath && <img className="article-cover" src={post.imagePath} alt="" />}<div className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} /><a className="article-source" href={post.originalUrl}>Ver publicación original ↗</a></article>;
}
