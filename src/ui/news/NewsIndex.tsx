/* eslint-disable @next/next/no-img-element -- Images are supplied by the station's WordPress site. */
import Link from "next/link";
import { getNews, NEWS_CATEGORIES } from "@/lib/news";
import "./news.css";

const date = new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Bogota" });
export async function NewsIndex({ category, page = 1 }: { category?: (typeof NEWS_CATEGORIES)[number]; page?: number }) {
  let result;
  try { result = await getNews(page, category?.id); } catch { result = null; }
  const posts = result?.posts ?? [];
  const base = category ? `/${category.slug}` : "/noticias";
  return <div className="news-page">
    <header className="news-page__hero"><p>HOLA ESTÉREO · ACTUALIDAD</p><h1>{category?.name ?? "Hola, actualidad"}<span>.</span></h1><p>Historias, música y noticias para estar más cerca de lo que pasa.</p></header>
    <nav className="news-filter" aria-label="Categorías de noticias"><Link href="/noticias" aria-current={!category ? "page" : undefined}>Todas</Link>{NEWS_CATEGORIES.map((item) => <Link key={item.slug} href={`/${item.slug}`} aria-current={category?.slug === item.slug ? "page" : undefined}>{item.name}</Link>)}</nav>
    <section className="news-content" aria-label="Noticias publicadas"><div className="news-content__heading"><h2>{category ? `Últimas en ${category.name}` : "Lo último"}</h2><span>DESDE SANTA FE DE ANTIOQUIA</span></div>
      {!result ? <p className="news-message">No pudimos cargar las noticias. Inténtalo de nuevo más tarde.</p> : posts.length === 0 ? <p className="news-message">No hay noticias disponibles en esta página.</p> : <div className="news-grid-new">{posts.map((post, i) => <article className={`news-item${i === 0 && page === 1 ? " news-item--feature" : ""}`} key={post.id}><Link href={post.linkPath}>
        <div className="news-item__image">{post.imagePath ? <img src={post.imagePath} alt="" loading={i === 0 ? "eager" : "lazy"} /> : <span>Hola Estéreo</span>}</div>
        <div className="news-item__copy"><p className="news-item__meta">{post.categoryName} <span>·</span> <time dateTime={post.publishedAt.toISOString()}>{date.format(post.publishedAt)}</time></p><h3>{post.title}</h3>{i === 0 && page === 1 && <p className="news-item__excerpt">{post.excerpt}</p>}<span className="news-item__read">Leer noticia ↗</span></div>
      </Link></article>)}</div>}
      {result && result.pages > 1 && <nav className="news-pagination" aria-label="Paginación">{page > 1 && <Link href={`${base}?pagina=${page - 1}`}>← Anteriores</Link>}<span>Página {page} de {result.pages}</span>{page < result.pages && <Link href={`${base}?pagina=${page + 1}`}>Siguientes →</Link>}</nav>}
    </section></div>;
}
