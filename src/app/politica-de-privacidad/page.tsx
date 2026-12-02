import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { getPage } from "@/lib/content";
import "@/ui/news/news.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Política de privacidad | Hola Estéreo" };

export default async function PrivacyPage() {
  const page = await getPage(await getDb(), "politica-de-privacidad");
  if (!page) notFound();
  return <article className="article-page"><h1>Política de privacidad</h1><div className="article-body" dangerouslySetInnerHTML={{ __html: page.contentHtml }} /></article>;
}
