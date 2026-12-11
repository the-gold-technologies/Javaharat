import type { ReactNode } from "react";
import { getAllSeo, getCategories, getProducts } from "@/lib/cms/content";
import type { PageKey } from "@/lib/cms/types";
import { CatalogProvider } from "./CatalogProvider";
import PageSchema from "./PageSchema";
import Header from "./Header";
import Footer from "./Footer";
import ScrollEffects from "./ScrollEffects";
import SmoothScroll from "./SmoothScroll";

/**
 * Header, footer and page-wide motion for every route. Rendered per page (not in the
 * root layout) so the scroll effects re-run for each page's content after navigation.
 * Also provides the live product list (CMS) and the page's JSON-LD.
 */
export default async function PageShell({
  page,
  children,
}: {
  page: PageKey;
  children: ReactNode;
}) {
  const [products, categories, allSeo] = await Promise.all([
    getProducts(),
    getCategories(),
    getAllSeo(),
  ]);
  return (
    <CatalogProvider products={products} categories={categories} heroTag={allSeo[page].heroTag}>
      <PageSchema page={page} />
      <Header />
      <main>{children}</main>
      <Footer />
      <SmoothScroll />
      <ScrollEffects />
    </CatalogProvider>
  );
}
