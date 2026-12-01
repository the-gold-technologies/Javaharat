import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import Catalogue from "@/components/Catalogue";
import CollectionArches from "./components/CollectionArches";
import { UpClose, Occasions, Pairings } from "./components/ProductSections";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { collectionsWithCounts, products } from "@/data/products";
import { whatsappLink, enquiryText } from "@/data/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse every piece by code — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold necklaces. Prices on request via WhatsApp.",
};

/** Hero and catalogue, then sections found only on this page (none shared with Home or About). */
export default function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Products"
        eyebrow={`${products.length} pieces · ${collectionsWithCounts.length} collections`}
        title={["Rose gold", "& 22K gold"]}
        sub="Pick a collection, open any piece for a closer look, and send us its code — we'll reply with price, weight and availability."
        aside={<CollectionArches />}
        actions={
          <>
            <a
              href="#catalogue"
              data-filter="all"
              className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Browse all
              <ArrowIcon className="ease-lux size-4 rotate-90 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
            <a
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              <WhatsAppIcon className="size-4" />
              Ask on WhatsApp
            </a>
          </>
        }
      />
      <UpClose />
      <Catalogue />
      <Pairings />
      <Occasions />
    </PageShell>
  );
}
