import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { pageMetadata } from "@/lib/cms/content";
import Catalogue from "@/components/Catalogue";
import ProductsHero from "./components/ProductsHero";
import UpClose from "./components/UpClose";
import Pairings from "./components/Pairings";
import Occasions from "./components/Occasions";

/** Title, description, etc. are edited in the CMS (SEO tab). */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("products");
}

/** Hero and catalogue, then sections found only on this page (none shared with Home or About). */
export default function ProductsPage() {
  return (
    <PageShell page="products">
      <ProductsHero />
      <UpClose />
      <Catalogue />
      <Pairings />
      <Occasions />
    </PageShell>
  );
}
