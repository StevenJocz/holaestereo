export type WpRendered = { rendered: string };

export type WpPost = {
  id: number;
  date_gmt: string;
  slug: string;
  link: string;
  title: WpRendered;
  excerpt: WpRendered;
  content: WpRendered;
  categories: number[];
  featured_media: number;
};

export type WpCategory = { id: number; slug: string; name: string };

export type WpMedia = { id: number; source_url: string; alt_text: string; mime_type: string };

export type WpPage = { id: number; slug: string; title: WpRendered; content: WpRendered };

export type WpEndpoint = "posts" | "categories" | "media" | "pages";

export type WpClient = { fetchAll<T>(endpoint: WpEndpoint): Promise<T[]> };
