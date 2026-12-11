import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Metadata } from "next";
import type { Category, CategoryId, Product } from "@/data/products";
import type { PageSeo as PageSeoRow, Product as ProductRow } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import {
  emptySeo,
  heroTags,
  pageInfo,
  pageKeys,
  type HeroTag,
  type PageKey,
  type PageSeo,
} from "./types";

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

const toHeroTag = (v: string): HeroTag =>
  (heroTags as readonly string[]).includes(v) ? (v as HeroTag) : "h1";

export const toPageSeo = (r: PageSeoRow): PageSeo => ({
  title: r.title,
  description: r.description,
  keywords: r.keywords,
  canonical: r.canonical,
  ogImage: r.ogImage,
  noIndex: r.noIndex,
  schema: r.schema,
  heroTag: toHeroTag(r.heroTag),
  gaId: r.gaId,
  gtmId: r.gtmId,
  searchConsoleId: r.searchConsoleId,
  headScripts: r.headScripts,
  bodyScripts: r.bodyScripts,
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

export type ChangeFreq = "daily" | "weekly" | "monthly";

export type CrawlConfig = {
  sitemapEnabled: boolean;
  includeProducts: boolean;
  changeFreq: ChangeFreq;
  priority: string;
  sitemapCustomContent: string;
  robotsTxt: string;
};

export function defaultRobotsTxt(siteUrl: string) {
  const base = siteUrl.replace(/\/$/, "");
  return `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${base}/sitemap.xml`;
}

export async function getCrawlConfig(): Promise<CrawlConfig> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  const row = await db.siteCrawlConfig.findUnique({ where: { id: "default" } });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const freq = row?.changeFreq;
  return {
    sitemapEnabled: row?.sitemapEnabled ?? true,
    includeProducts: row?.includeProducts ?? true,
    changeFreq: freq === "daily" || freq === "monthly" ? freq : "weekly",
    priority: row?.priority || "0.8",
    sitemapCustomContent: row?.sitemapCustomContent ?? "",
    robotsTxt: row?.robotsTxt.trim() ? row.robotsTxt : defaultRobotsTxt(siteUrl),
  };
}
