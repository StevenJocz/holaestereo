import type { Metadata } from "next";
import { NewsIndex } from "@/ui/news/NewsIndex";
export const metadata: Metadata = { title: "Noticias | Hola Estéreo", description: "Noticias, música y actualidad de Hola Estéreo." };
export default async function Page({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) {
  const raw = Number((await searchParams).pagina ?? 1);
  const page = Number.isSafeInteger(raw) && raw > 0 ? Math.min(raw, 1000) : 1;
  return <NewsIndex page={page} />;
}
