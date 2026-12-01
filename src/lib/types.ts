/** Lo que necesita una tarjeta de noticia para pintarse (listas, portada, relacionadas). */
export type PostCard = {
  title: string;
  slug: string;
  linkPath: string;
  categorySlug: string;
  categoryName: string;
  excerpt: string;
  publishedAt: Date;
  imagePath: string | null;
};
