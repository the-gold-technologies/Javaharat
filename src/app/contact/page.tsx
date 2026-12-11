import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/cms/content";
import ContactHero from "./components/ContactHero";
import ContactPanel from "./components/ContactPanel";
import ContactMap from "./components/ContactMap";
import Visit from "@/components/Visit";
import Faq from "@/components/Faq";

/** Title, description, etc. are edited in the CMS (SEO tab). */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("contact");
}

export default function ContactPage() {
  return (
    <PageShell page="contact">
      <ContactHero />
      <ContactPanel />
      <ContactMap />
      <Visit contactStrip={false} />
      <Faq />
    </PageShell>
  );
}
