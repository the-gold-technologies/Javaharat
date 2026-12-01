import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import {
  AboutHero,
  Manifesto,
  AboutQuote,
  Promises,
  Lookbook,
  AboutInvite,
} from "./components/AboutSections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${site.name} ${site.byline.replace(/^By/, "by")} — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold heritage necklaces.`,
};

/** No sections shared with the Home page. */
export default function AboutPage() {
  return (
    <PageShell>
      <AboutHero />
      <Manifesto />
      <AboutQuote />
      <Promises />
      <Lookbook />
      <AboutInvite />
    </PageShell>
  );
}
