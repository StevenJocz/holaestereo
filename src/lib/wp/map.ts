import he from "he";
import type { WpPost } from "./types";

export function decodeEntities(s: string): string {
  return he.decode(s);
}

function plainText(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
}

export function mapPost(wp: WpPost) {
  return {
    wpId: wp.id,
    slug: wp.slug,
    title: plainText(wp.title.rendered),
    excerpt: plainText(wp.excerpt.rendered),
    contentHtml: wp.content.rendered,
    publishedAt: new Date(wp.date_gmt.endsWith("Z") ? wp.date_gmt : `${wp.date_gmt}Z`),
    linkPath: new URL(wp.link).pathname,
    categoryWpId: wp.categories[0],
    featuredMediaWpId: wp.featured_media > 0 ? wp.featured_media : null,
  };
}
