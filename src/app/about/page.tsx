import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/cms/content";
import AboutHero from "./components/AboutHero";
import Manifesto from "./components/Manifesto";
import Journey from "./components/Journey";
import Founder from "./components/Founder";
import AboutQuote from "./components/AboutQuote";
import Promises from "./components/Promises";
import Lookbook from "./components/Lookbook";
import AboutInvite from "./components/AboutInvite";

/** Title, description, keywords and JSON-LD are edited in the CMS (SEO tab). */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("about");
}

/** No sections shared with the Home page. */
export default function AboutPage() {
  return (
    <PageShell page="about">
      <AboutHero />
      <Manifesto />
      <Journey />
      <Founder />
      <AboutQuote />
      <Promises />
      <Lookbook />
      <AboutInvite />
    </PageShell>
  );
}
