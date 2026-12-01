import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import {
  Manifesto,
  AboutQuote,
  Promises,
  Lookbook,
  AboutInvite,
} from "@/components/AboutSections";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${site.name} ${site.byline.replace(/^By/, "by")} — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold heritage necklaces.`,
};

/** No sections shared with the Home page. */
export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumb="About us"
        eyebrow={`${site.name} · ${site.byline}`}
        title={["Jewels chosen", "to be kept"]}
        sub="Statement pieces in 14K rose gold and heritage necklaces in 22K yellow gold — shown as they are worn, quoted by code, and ready to try in store."
        image={{
          src: "/products/H-NS355.jpg",
          alt: "Model wearing a 14K rose-gold necklace with red stones",
          focus: "object-[50%_40%]",
        }}
        inset={{
          src: "/products/ALR619.jpg",
          alt: "Rose-gold cocktail ring with a blue stone",
          focus: "object-[50%_78%]",
        }}
        note={
          <>
            <span className="text-gold-deep block text-[0.55rem] font-medium tracking-[0.28em] uppercase">
              Two golds
            </span>
            <span className="font-display block text-xl leading-tight">14K · 22K</span>
          </>
        }
        actions={
          <>
            <Link
              href="/products"
              className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Explore products
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Visit us
            </Link>
          </>
        }
      />
      <Manifesto />
      <AboutQuote />
      <Promises />
      <Lookbook />
      <AboutInvite />
    </PageShell>
  );
}
