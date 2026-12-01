import Link from "next/link";
import type { PostCard as PostCardData } from "@/lib/types";

const dateFormat = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Bogota",
});

/**
 * Tarjeta de noticia con la forma de la tarjeta de producto de la referencia:
 * foto vertical 340/490 sobre gris, etiqueta encima de la foto, esquinas que
 * aparecen al pasar el ratón y debajo título y fecha en máquina de escribir.
 * Sin imagen, un bloque amarillo con el logo (fondo CSS, sin <img>).
 */
export function PostCard({ post }: { post: PostCardData }) {
  return (
    <article className="post-card">
      <Link href={post.linkPath} className="post-card__link">
        <div className="post-card__media">
          {post.imagePath ? (
            // Rutas locales de /public/media ya optimizadas en la migración.
            // eslint-disable-next-line @next/next/no-img-element
            <img className="post-card__image" src={post.imagePath} alt="" loading="lazy" decoding="async" />
          ) : (
            <div className="post-card__placeholder" data-placeholder="true" aria-hidden="true" />
          )}
          <span className="post-card__category">{post.categoryName}</span>
          <span className="post-card__corner post-card__corner--tl" aria-hidden="true" />
          <span className="post-card__corner post-card__corner--tr" aria-hidden="true" />
          <span className="post-card__corner post-card__corner--bl" aria-hidden="true" />
          <span className="post-card__corner post-card__corner--br" aria-hidden="true" />
        </div>
        <div className="post-card__info">
          <h3 className="post-card__title">{post.title}</h3>
          <time className="post-card__date" dateTime={post.publishedAt.toISOString()}>
            {dateFormat.format(post.publishedAt)}
          </time>
        </div>
      </Link>
    </article>
  );
}
