"use client";

import { createContext, use, useMemo, type ReactNode } from "react";
import { withCounts, type Category, type Product } from "@/data/products";
import type { HeroTag } from "@/lib/cms/types";

const CatalogContext = createContext<{
  products: Product[];
  categories: Category[];
  heroTag: HeroTag;
} | null>(null);

/** Hands the live product list and collections (from the CMS) to the client components of a page. */
export function CatalogProvider({
  products,
  categories = [],
  heroTag = "h1",
  children,
}: {
  products: Product[];
  categories?: Category[];
  heroTag?: HeroTag;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ products, categories, heroTag }),
    [products, categories, heroTag],
  );
  return <CatalogContext value={value}>{children}</CatalogContext>;
}

export function useCatalog() {
  const ctx = use(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used inside <CatalogProvider>");
  const { products, categories, heroTag } = ctx;
  return useMemo(() => {
    const live = new Map(products.map((p) => [p.code, p]));
    return {
      products,
      heroTag,
      collections: withCounts(products, categories),
      /**
       * Returns the live product matching the code from the database, or falls back to the
       * first live product if that specific code is not present.
       */
      byCode: (code: string) => (live.get(code) ?? products[0])!,
      find: (code: string) => live.get(code),
    };
  }, [products, categories, heroTag]);
}
