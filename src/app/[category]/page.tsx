import { notFound } from "next/navigation";
import { categoryBySlug } from "@/lib/news";
import { NewsIndex } from "@/ui/news/NewsIndex";
export default async function Page({ params, searchParams }: { params: Promise<{ category: string }>; searchParams: Promise<{ pagina?: string }> }) {
  const category = categoryBySlug((await params).category);
  if (!category) notFound();
  const raw = Number((await searchParams).pagina ?? 1);
  return <NewsIndex category={category} page={Number.isSafeInteger(raw) && raw > 0 ? Math.min(raw, 1000) : 1} />;
}
