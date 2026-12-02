import he from "he";
import sanitizeHtml from "sanitize-html";
import type { PostCard } from "./types";

export const NEWS_CATEGORIES = [
  { id: 179, slug: "judiciales", name: "Judiciales" },
  { id: 178, slug: "deportes", name: "Deportes" },
  { id: 175, slug: "entretenimiento", name: "Entretenimiento" },
  { id: 176, slug: "musica", name: "Música" },
  { id: 177, slug: "tecnologia", name: "Tecnología" },
] as const;
export const categoryBySlug = (slug: string) => NEWS_CATEGORIES.find((category) => category.slug === slug);

type WpPost = {
  id: number; slug: string; link: string; date_gmt: string;
  title: { rendered: string }; excerpt: { rendered: string }; content: { rendered: string }; categories: number[];
  _embedded?: { "wp:featuredmedia"?: { source_url?: string }[]; author?: { name?: string }[] };
};
export type VideoSource = { kind: "youtube" | "file" | "social"; url: string };
export type NewsPost = PostCard & { id: number; content: string; author: string | null; originalUrl: string; video: VideoSource | null };
/** Solo acepta fuentes conocidas; nunca incrustamos HTML arbitrario del sitio original. */
export function extractVideo(html: string): VideoSource | null {
  let result: VideoSource | null = null;
  sanitizeHtml(html, {
    allowedTags: ["iframe", "video", "source", "a"],
    allowedAttributes: { iframe: ["src"], video: ["src"], source: ["src"], a: ["href"] },
    transformTags: { "*": (tag, attrs) => {
      const raw = tag === "a" ? attrs.href : attrs.src;
      if (!result && raw) {
        try {
          const url = new URL(raw);
          if (url.protocol === "https:") {
            const id = url.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{11})\/?$/)?.[1];
            if (tag === "iframe" && ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"].includes(url.hostname) && id) result = { kind: "youtube", url: `https://www.youtube-nocookie.com/embed/${id}` };
            else if (["video", "source"].includes(tag) && ["www.holaestereo.com", "holaestereo.com"].includes(url.hostname) && url.pathname.startsWith("/wp-content/uploads/") && /\.mp4$/i.test(url.pathname)) result = { kind: "file", url: url.href };
            else if (tag === "a" && ["www.facebook.com", "facebook.com", "www.instagram.com", "instagram.com"].includes(url.hostname) && (/\/videos?\//.test(url.pathname) || /\/p\//.test(url.pathname))) result = { kind: "social", url: url.href };
          }
        } catch { /* Dirección inválida. */ }
      }
      return { tagName: tag, attribs: attrs };
    } },
  });
  return result;
}
const plain = (html: string) => he.decode(sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })).trim();
export const cleanArticle = (html: string) => sanitizeHtml(html, {
  allowedTags: ["p", "h2", "h3", "h4", "strong", "em", "b", "i", "ul", "ol", "li", "blockquote", "a", "br", "img", "figure", "figcaption"],
  allowedAttributes: { a: ["href", "title"], img: ["src", "alt", "width", "height", "loading"] },
  allowedSchemes: ["https", "http", "mailto"],
});
export function mapPost(post: WpPost): NewsPost {
  const category = NEWS_CATEGORIES.find((item) => post.categories.includes(item.id));
  const original = new URL(post.link);
  const path = original.hostname === "www.holaestereo.com" || original.hostname === "holaestereo.com" ? original.pathname.replace(/\/$/, "") : `/${category?.slug ?? "noticias"}/${post.slug}`;
  return { id: post.id, slug: post.slug, linkPath: path, originalUrl: post.link, title: plain(post.title.rendered), excerpt: plain(post.excerpt.rendered), content: cleanArticle(post.content.rendered), video: post.categories.includes(172) ? extractVideo(post.content.rendered) : null, publishedAt: new Date(`${post.date_gmt}Z`), categorySlug: category?.slug ?? "noticias", categoryName: category?.name ?? "Noticias", imagePath: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null, author: post._embedded?.author?.[0]?.name ?? null };
}

const API = "https://www.holaestereo.com/wp-json/wp/v2/posts";
async function request(params: URLSearchParams): Promise<{ posts: NewsPost[]; pages: number }> {
  params.set("_embed", "1");
  const response = await fetch(`${API}?${params}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`WordPress: ${response.status}`);
  const data: WpPost[] = await response.json();
  return { posts: data.map(mapPost), pages: Number(response.headers.get("X-WP-TotalPages") ?? 1) };
}
export function getNews(page = 1, categoryId?: number) {
  const params = new URLSearchParams({ per_page: "9", page: String(page), categories: categoryId ? String(categoryId) : NEWS_CATEGORIES.map((item) => item.id).join(",") });
  return request(params);
}
export async function getArticle(slug: string) {
  const { posts } = await request(new URLSearchParams({ slug, per_page: "1" }));
  return posts[0] ?? null;
}
export function getGalleries() {
  return request(new URLSearchParams({ categories: "174", per_page: "100" }));
}
export async function getGallery(slug: string) {
  const { posts } = await request(new URLSearchParams({ categories: "174", slug, per_page: "1" }));
  return posts[0] ?? null;
}
export function getVideos() { return request(new URLSearchParams({ categories: "172", per_page: "100" })); }
export async function getVideo(slug: string) {
  const { posts } = await request(new URLSearchParams({ categories: "172", slug, per_page: "1" }));
  return posts[0] ?? null;
}
