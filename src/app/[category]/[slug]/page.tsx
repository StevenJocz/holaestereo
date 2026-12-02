/* eslint-disable @next/next/no-img-element -- Las imágenes son medios migrados en /media. */
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getPost } from "@/lib/content";
import "@/ui/news/news.css";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const post = await getPost(await getDb(), category, slug);
  if (!post) notFound();
  return <article className="article-page"><Link className="article-back" href={`/${category}`}>← Volver a {post.categoryName}</Link><p className="news-item__meta">{post.categoryName} · <time dateTime={post.publishedAt.toISOString()}>{new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(post.publishedAt)}</time></p><h1>{post.title}</h1>{post.excerpt && <p className="article-intro">{post.excerpt}</p>}{post.imagePath && <img className="article-cover" src={post.imagePath} alt="" />}<div className="article-body" dangerouslySetInnerHTML={{ __html: post.contentHtml }} /></article>;
}
