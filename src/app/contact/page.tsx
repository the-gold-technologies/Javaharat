import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import ContactPanel from "./components/ContactPanel";
import Visit from "@/components/Visit";
import Faq from "@/components/Faq";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink, enquiryText } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Visit ${site.name}, call us, or send a product code on WhatsApp for price and availability.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Contact us"
        eyebrow={`Visit ${site.name}`}
        title={["We'd love to", "hear from you"]}
        sub="Ask about a piece, check today's price, or plan a visit to try it on. Send us a product code and we'll take it from there."
        image={{
          src: "/hero/festive-gold.jpg",
          alt: "Model in warm light wearing a gold choker necklace and earrings",
          focus: "object-[50%_35%]",
        }}
        inset={{
          src: "/products/H-LR3445.jpg",
          alt: "Rose-gold cocktail dual finger ring",
        }}
        note={
          <>
            <span className="text-gold-deep block text-[0.55rem] font-medium tracking-[0.28em] uppercase">
              Open
            </span>
            <span className="font-display block max-w-[11rem] text-base leading-snug">
              {site.hours}
            </span>
          </>
        }
        actions={
          <>
            <a
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              <WhatsAppIcon className="size-4" />
              Chat on WhatsApp
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              <PhoneIcon className="size-4" />
              Call us
            </a>
          </>
        }
      />
      <ContactPanel />
      <Visit contactStrip={false} />
      <Faq />
    </PageShell>
  );
}
