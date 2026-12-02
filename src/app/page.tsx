import { getDb } from "@/lib/db";
import { latestPosts, listCategories, listPosts, NAV_CATEGORIES } from "@/lib/content";
import { ABOUT_TEXT } from "@/lib/site";
import { About } from "@/ui/home/About";
import { Backstage } from "@/ui/home/Backstage";
import { Collections } from "@/ui/home/Collections";
import { ContactCta } from "@/ui/home/ContactCta";
import { Hero } from "@/ui/home/Hero";
import { LatestNews } from "@/ui/home/LatestNews";
import { SignalInterlude } from "@/ui/home/SignalInterlude";
import { WordsHighlight } from "@/ui/home/WordsHighlight";
import { Voices } from "@/ui/home/Voices";
import "@/ui/home/home.css";

export const dynamic = "force-dynamic";

export default async function Home() {
  const db = await getDb();
  const [cats, latest, pool] = await Promise.all([
    listCategories(db),
    latestPosts(db, 6),
    listPosts(db, { categorySlugs: NAV_CATEGORIES, pageSize: 40 }),
  ]);
  const categories = NAV_CATEGORIES.map((slug) => cats.find((c) => c.slug === slug)).filter((c) => !!c);
  const withImage = pool.items.filter((p) => p.imagePath);
  return (
    <>
      <Hero />
      <SignalInterlude />
      <Collections categories={categories} posts={pool.items} />
      <Backstage imagePath={withImage[3]?.imagePath ?? withImage[0]?.imagePath ?? null} />
      <WordsHighlight />
      <About text={ABOUT_TEXT} />
      <Voices />
      <LatestNews posts={latest} />
      <ContactCta />
    </>
  );
}
