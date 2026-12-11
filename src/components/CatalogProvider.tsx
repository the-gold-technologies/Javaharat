"use client";

import { createContext, use, useMemo, type ReactNode } from "react";
import { seedProducts, withCounts, type Product } from "@/data/products";

const CatalogContext = createContext<Product[] | null>(null);

/** Hands the live product list (from the CMS) to the client components of a page. */
export function CatalogProvider({
  products,
  children,
}: {
  products: Product[];
  children: ReactNode;
}) {
  return <CatalogContext value={products}>{children}</CatalogContext>;
}

const seedByCode = new Map(seedProducts.map((p) => [p.code, p]));

export function useCatalog() {
  const products = use(CatalogContext);
  if (!products) throw new Error("useCatalog must be used inside <CatalogProvider>");
  return useMemo(() => {
    const live = new Map(products.map((p) => [p.code, p]));
    return {
      products,
      collections: withCounts(products),
      /**
       * A piece featured by code in an editorial section. Falls back to the launch data if it
       * was removed in the CMS, so the section keeps its designed photo.
       */
      byCode: (code: string) => (live.get(code) ?? seedByCode.get(code))!,
      find: (code: string) => live.get(code),
    };
  }, [products]);
}
