import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  wpId: integer("wp_id").unique(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
});

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  wpId: integer("wp_id").unique(),
  path: text("path").notNull().unique(),
  sourceUrl: text("source_url").notNull(),
  alt: text("alt").notNull().default(""),
  mimeType: text("mime_type"),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  wpId: integer("wp_id").unique(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull().default(""),
  contentHtml: text("content_html").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull(),
  linkPath: text("link_path").notNull().unique(),
  categoryId: integer("category_id").references(() => categories.id),
  featuredMediaId: integer("featured_media_id").references(() => media.id),
});

export const pages = pgTable("pages", {
  id: serial("id").primaryKey(),
  wpId: integer("wp_id").unique(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  contentHtml: text("content_html").notNull(),
});
