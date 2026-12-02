import { SAMPLE_ABOUT, SAMPLE_CATEGORIES, SAMPLE_POSTS } from "@/lib/sample-content";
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

/** Portada. En la Fase 1 lee el contenido de muestra; la Fase 2 lo cambia por la base de datos. */
export default function Home() {
  return (
    <>
      <Hero />
      <SignalInterlude />
      <Collections categories={SAMPLE_CATEGORIES} posts={SAMPLE_POSTS} />
      <Backstage imagePath={SAMPLE_POSTS[3]?.imagePath ?? null} />
      <WordsHighlight />
      <About text={SAMPLE_ABOUT} />
      <Voices />
      <LatestNews posts={SAMPLE_POSTS.slice(0, 6)} />
      <ContactCta />
    </>
  );
}
