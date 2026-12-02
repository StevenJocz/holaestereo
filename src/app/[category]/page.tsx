import { notFound } from "next/navigation";
import { NAV_CATEGORIES } from "@/lib/content";
import { parsePage } from "@/lib/params";
import { NewsIndex } from "@/ui/news/NewsIndex";

export const dynamic = "force-dynamic";

export default async function Page({ params, searchParams }: { params: Promise<{ category: string }>; searchParams: Promise<{ pagina?: string }> }) {
  const { category } = await params;
  if (!(NAV_CATEGORIES as readonly string[]).includes(category)) notFound();
  return <NewsIndex category={category} page={parsePage((await searchParams).pagina)} />;
}
