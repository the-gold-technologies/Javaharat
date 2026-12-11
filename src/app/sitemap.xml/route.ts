import { getAllSeo, getCategories, getCrawlConfig } from "@/lib/cms/content";
import { pageInfo, pageKeys } from "@/lib/cms/types";

const escXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const cfg = await getCrawlConfig();
  if (!cfg.sitemapEnabled) {
    return new Response("", { status: 404 });
  }

  if (cfg.sitemapCustomContent.trim()) {
    return new Response(cfg.sitemapCustomContent, {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const [allSeo, categories] = await Promise.all([getAllSeo(), getCategories()]);
  const defaultPriority = Math.min(1, Math.max(0.1, Number(cfg.priority) || 0.8));

  const urls: { loc: string; changefreq: string; priority: string }[] = [];
  for (const key of pageKeys) {
    if (allSeo[key].noIndex) continue;
    urls.push({
      loc: `${siteUrl}${pageInfo[key].path === "/" ? "" : pageInfo[key].path}`,
      changefreq: cfg.changeFreq,
      priority: key === "home" ? "1.0" : defaultPriority.toFixed(1),
    });
  }

  if (cfg.includeProducts && !allSeo.products.noIndex) {
    for (const c of categories) {
      urls.push({
        loc: `${siteUrl}/products?category=${encodeURIComponent(c.id)}`,
        changefreq: cfg.changeFreq,
        priority: Math.max(0.1, Number((defaultPriority - 0.1).toFixed(1))).toFixed(1),
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escXml(u.loc)}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
