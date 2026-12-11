import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/cms/content";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Collections from "./components/Collections";
import GoldShowcase from "./components/GoldShowcase";
import Story from "./components/Story";
import Catalogue from "@/components/Catalogue";
import Care from "./components/Care";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";

/** Title, description, etc. are edited in the CMS (SEO tab). */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("home");
}

export default function Home() {
  return (
    <PageShell page="home">
      <Hero />
      <Marquee />
      <Collections />
      <GoldShowcase />
      <Story />
      <Catalogue perCategory={2} />
      <Care />
      <Visit />
      <Faq />
    </PageShell>
  );
}
