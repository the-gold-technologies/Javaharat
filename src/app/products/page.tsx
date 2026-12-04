import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Catalogue from "@/components/Catalogue";
import ProductsHero from "./components/ProductsHero";
import UpClose from "./components/UpClose";
import Pairings from "./components/Pairings";
import Occasions from "./components/Occasions";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse every piece by code — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold necklaces. Prices on request via WhatsApp.",
};

/** Hero and catalogue, then sections found only on this page (none shared with Home or About). */
export default function ProductsPage() {
  return (
    <PageShell>
      <ProductsHero />
      <UpClose />
      <Catalogue />
      <Pairings />
      <Occasions />
    </PageShell>
  );
}
