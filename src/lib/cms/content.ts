import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Metadata } from "next";
import type { Category, CategoryId, Product } from "@/data/products";
import type { PageSeo as PageSeoRow, Product as ProductRow } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { emptySeo, pageInfo, pageKeys, type PageKey, type PageSeo } from "./types";

/**
 * Read side of the CMS for the public site. Content lives in PostgreSQL (Prisma, see
 * prisma/schema.prisma) and is cached under one tag; every CMS save calls
 * `updateTag(CMS_TAG)`, so changes show on the site straight away.
 */
export const CMS_TAG = "cms";

export const toProduct = (r: ProductRow): Product => ({
  code: r.code,
  name: r.name,
  category: r.category as CategoryId,
  metal: r.metal,
  ...(r.price != null && { price: r.price }),
  image: r.images[0] ?? "",
  more: r.images.slice(1),
  ...(r.menuFeatured && { menuFeatured: true }),
});

export const toPageSeo = (r: PageSeoRow): PageSeo => ({
  title: r.title,
  description: r.description,
  keywords: r.keywords,
  canonical: r.canonical,
  ogImage: r.ogImage,
  noIndex: r.noIndex,
  schema: r.schema,
});

/** The catalogue in display order. */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max"); // only changes through the CMS, which refreshes the tag
  const rows = await db.product.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  return rows.filter((r) => r.images.length > 0).map(toProduct);
}

/** Collections in display order, read from the database. */
export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  const rows = await db.category.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  return rows.map((r) => ({ id: r.id, name: r.name, line: r.line, cover: r.cover }));
}

/** SEO of every page from the database; pages not yet saved default to empty fields. */
export async function getAllSeo(): Promise<Record<PageKey, PageSeo>> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  const rows = await db.pageSeo.findMany();
  const byPage = new Map(rows.map((r) => [r.page, toPageSeo(r)]));
  return Object.fromEntries(pageKeys.map((k) => [k, byPage.get(k) ?? emptySeo])) as Record<
    PageKey,
    PageSeo
  >;
}

/** Page metadata from the CMS, for a page's `generateMetadata`. */
export async function pageMetadata(key: PageKey): Promise<Metadata> {
  const s = (await getAllSeo())[key];
  const description = s.description || undefined;
  const images = s.ogImage ? [{ url: s.ogImage, width: 1200, height: 630 }] : undefined;
  return {
    title: { absolute: s.title },
    description,
    keywords: s.keywords.length ? s.keywords : undefined,
    alternates: s.canonical ? { canonical: s.canonical } : undefined,
    openGraph: {
      type: "website",
      title: s.title,
      description,
      url: s.canonical || pageInfo[key].path,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: s.title,
      description,
      images: images?.map((i) => i.url),
    },
    robots: s.noIndex ? { index: false, follow: false } : undefined,
  };
}

/** A page's JSON-LD, ready for a <script> tag, or null. */
export async function pageSchema(key: PageKey): Promise<string | null> {
  const s = (await getAllSeo())[key].schema.trim();
  return s ? JSON.stringify(JSON.parse(s)).replace(/</g, "\\u003c") : null;
}
