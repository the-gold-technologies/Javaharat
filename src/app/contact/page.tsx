import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactHero from "./components/ContactHero";
import ContactPanel from "./components/ContactPanel";
import ContactMap from "./components/ContactMap";
import Visit from "@/components/Visit";
import Faq from "@/components/Faq";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Visit ${site.name}, call us, or send a product code on WhatsApp for price and availability.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactHero />
      <ContactPanel />
      <ContactMap />
      <Visit contactStrip={false} />
      <Faq />
    </PageShell>
  );
}
