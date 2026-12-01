"use client";

import Link from "next/link";
import { useRef } from "react";
import type { PostCard } from "@/lib/types";
import { CtaBadge } from "../CtaBadge";
import { SectionTitle } from "../SectionTitle";
import { SplitReveal } from "../SplitReveal";
import { Typewriter } from "../Typewriter";
import { useFitWords } from "../fitWords";
import { PhotoShape, shapeFor } from "./PhotoShape";
import "./photo-shapes.css";

type CollectionsProps = {
  categories: { slug: string; name: string }[];
  /** Noticias de donde salen las fotos que aparecen al pasar el ratón por cada categoría. */
  posts: PostCard[];
};

/** Tres fotos por categoría: primero las de esa categoría, luego las demás. */
function photosFor(slug: string, posts: PostCard[]): string[] {
  const withImage = posts.filter((p) => p.imagePath);
  const own = withImage.filter((p) => p.categorySlug === slug);
  const rest = withImage.filter((p) => p.categorySlug !== slug);
  return [...own, ...rest].slice(0, 3).map((p) => p.imagePath!);
}

/**
 * La lista numerada de la referencia ("Collections") con las categorías de
 * noticias, a sangre sobre el azul de la marca. En hover el número se tapa
 * con un fondo que sube desde abajo, el nombre cambia de color y salen tres
 * fotos girando, recortadas con formas del pueblo (PhotoShape) y con su
 * contorno de línea.
 */
export function Collections({ categories, posts }: CollectionsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  // Todos los nombres con el mismo tamaño: el que hace caber el más largo.
  useFitWords(listRef, ".collections__name");

  return (
    <section className="collections bg-blue">
      <header className="collections__header">
        <span className="corner-marks" aria-hidden="true" />
        <SectionTitle text="Noticias" className="collections__title" />
      </header>

      <ul ref={listRef} className="collections__list" data-fit-box="">
        {categories.map((category, i) => (
          <li key={category.slug} className={`collections__item${i % 2 ? " collections__item--mirror" : ""}`}>
            <Link href={`/${category.slug}`} className="collections__link">
              <span className="collections__number subtitle">
                <Typewriter text={String(i + 1).padStart(2, "0")} />
              </span>
              <SplitReveal text={category.name} as="h3" className="collections__name title-lg" />
              <span className="collections__photos" aria-hidden="true">
                {photosFor(category.slug, posts).map((src, p) => (
                  <span key={p} className={`collections__photo collections__photo--${p + 1}`}>
                    {/* Las formas siguen en ciclo por toda la lista: cada categoría estrena otras. */}
                    <PhotoShape src={src} alt="" shape={shapeFor(i * 3 + p)} />
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <CtaBadge href="/noticias" label="Todas las noticias" className="collections__cta" />
    </section>
  );
}
