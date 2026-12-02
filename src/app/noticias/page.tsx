import type { Metadata } from "next";
import { parsePage } from "@/lib/params";
import { NewsIndex } from "@/ui/news/NewsIndex";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Noticias | Hola Estéreo", description: "Noticias, música y actualidad de Hola Estéreo." };

export default async function Page({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) {
  return <NewsIndex page={parsePage((await searchParams).pagina)} />;
}
