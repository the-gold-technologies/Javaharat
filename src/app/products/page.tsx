import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import Catalogue from "@/components/Catalogue";
import Care from "@/components/Care";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { collectionsWithCounts, products, PHOTO } from "@/data/products";
import { whatsappLink, enquiryText } from "@/data/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse every piece by code — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold necklaces. Prices on request via WhatsApp.",
};

/** Three arched collection tiles in the hero; they filter the catalogue below. */
function CollectionArches() {
  return (
    <ul className="grid grid-cols-3 items-end gap-3 sm:gap-5">
      {collectionsWithCounts.map((c, i) => (
        <li key={c.id} className={`ph-tile ${i === 1 ? "lg:-translate-y-10" : ""}`}>
          <a href="#catalogue" data-filter={c.id} className="group block text-center">
            <span className="border-gold-soft/35 group-hover:border-gold-soft block rounded-t-full border p-1.5 transition-colors duration-500">
              <span className="bg-plum-soft relative block aspect-[3/5] overflow-hidden rounded-t-full">
                <Image
                  src={c.cover}
                  alt=""
                  width={PHOTO.width}
                  height={PHOTO.height}
                  priority
                  sizes="(min-width: 1024px) 10rem, 30vw"
                  className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                />
              </span>
            </span>
            <span className="font-display mt-4 block text-lg leading-tight sm:text-xl md:text-2xl">
              {c.name}
            </span>
            <span className="text-gold-soft mt-1 inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.22em] uppercase">
              {c.count} pieces
              <ArrowIcon className="ease-lux size-3 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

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
      <Catalogue />
      <Care />
    </PageShell>
  );
}
