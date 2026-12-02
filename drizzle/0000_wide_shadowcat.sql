CREATE TABLE "categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"wp_id" integer,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	CONSTRAINT "categories_wp_id_unique" UNIQUE("wp_id"),
	CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" serial PRIMARY KEY NOT NULL,
	"wp_id" integer,
	"path" text NOT NULL,
	"source_url" text NOT NULL,
	"alt" text DEFAULT '' NOT NULL,
	"mime_type" text,
	CONSTRAINT "media_wp_id_unique" UNIQUE("wp_id"),
	CONSTRAINT "media_path_unique" UNIQUE("path")
);
--> statement-breakpoint
CREATE TABLE "pages" (
	"id" serial PRIMARY KEY NOT NULL,
	"wp_id" integer,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"content_html" text NOT NULL,
	CONSTRAINT "pages_wp_id_unique" UNIQUE("wp_id"),
	CONSTRAINT "pages_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"wp_id" integer,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"excerpt" text DEFAULT '' NOT NULL,
	"content_html" text NOT NULL,
	"published_at" timestamp with time zone NOT NULL,
	"link_path" text NOT NULL,
	"category_id" integer,
	"featured_media_id" integer,
	CONSTRAINT "posts_wp_id_unique" UNIQUE("wp_id"),
	CONSTRAINT "posts_link_path_unique" UNIQUE("link_path")
);
--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_media_id_media_id_fk" FOREIGN KEY ("featured_media_id") REFERENCES "public"."media"("id") ON DELETE no action ON UPDATE no action;