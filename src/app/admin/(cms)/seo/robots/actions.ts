"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { CMS_TAG } from "@/lib/cms/content";
import { db } from "@/lib/db";

export async function saveCrawlConfig(input: {
  sitemapEnabled: boolean;
  sitemapCustomContent: string;
  robotsTxt: string;
}) {
  await requireAdmin();
  const robotsTxt = input.robotsTxt.trim();
  const sitemapCustomContent = input.sitemapCustomContent.trim();

  await db.siteCrawlConfig.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      sitemapEnabled: input.sitemapEnabled,
      sitemapCustomContent,
      robotsTxt,
    },
    update: {
      sitemapEnabled: input.sitemapEnabled,
      sitemapCustomContent,
      robotsTxt,
    },
  });
  await db.activity.create({
    data: { text: "Updated Sitemap & Robots.txt settings" },
  });
  updateTag(CMS_TAG);
  revalidatePath("/admin/seo/robots");
  revalidatePath("/robots.txt");
  revalidatePath("/sitemap.xml");
  return { ok: true };
}
