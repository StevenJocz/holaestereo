import type { PostCard as PostCardData } from "@/lib/types";
import { CtaBadge } from "../CtaBadge";
import { PostCard } from "../PostCard";
import { SectionTitle } from "../SectionTitle";

/**
 * Grilla "Gifts" de la referencia con las últimas noticias: tres columnas, las
 * de los lados subidas junto al título; en móvil, una sola columna.
 * El orden de lectura es el de las columnas: 1-4 | 2-5 | 3-6.
 */
export function LatestNews({ posts }: { posts: PostCardData[] }) {
  const numbered = posts.map((post, index) => ({ post, index }));
  const columns = [0, 1, 2].map((c) => numbered.filter(({ index }) => index % 3 === c));

  return (
    <section className="latest">
      <div className="wrapper">
        <div className="latest__canvas">
          <SectionTitle text="Lo último" className="latest__title" />
          <div className="latest__grid">
            {columns.map((column, c) => (
              <ul key={c} className="latest__col">
                {column.map(({ post, index }) => (
                  // En móvil las columnas se funden (display: contents) y `order` devuelve el orden cronológico.
                  <li key={post.slug} style={{ order: index }}>
                    <PostCard post={post} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <CtaBadge href="/noticias" label="Más noticias" className="latest__cta" />
        </div>
      </div>
    </section>
  );
}
