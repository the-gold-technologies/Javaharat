import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { toPageSeo } from "@/lib/cms/content";
import { defaultSeo } from "@/lib/cms/defaults";
import { checkSeo } from "@/lib/cms/seo-check";
import { pageInfo, pageKeys } from "@/lib/cms/types";
import { db } from "@/lib/db";
import { Badge, PageHeader, ui } from "../../components/ui";

export const metadata: Metadata = { title: "SEO" };

const siteHost = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
  .replace(/^https?:\/\//, "")
  .replace(/\/$/, "");

export default async function SeoList() {
  await requireAdmin();
  const rows = await db.pageSeo.findMany();
  const byPage = new Map(rows.map((r) => [r.page, { seo: toPageSeo(r), updatedAt: r.updatedAt }]));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Search & social"
        title="SEO"
        description="How each page appears on Google and when its link is shared. Select a page to edit it."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {pageKeys.map((k) => {
          const s = byPage.get(k)?.seo ?? defaultSeo[k];
          const { score, status, notes } = checkSeo(s);
          const issues = notes.filter((n) => n.level !== "good");
          return (
            <li key={k}>
              <Link
                href={`/admin/seo/${k}`}
                className={`${ui.card} group block h-full p-5 transition hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-2xl">{pageInfo[k].label}</h2>
                  <Badge tone={status}>{score}%</Badge>
                </div>
                {/* Google-style snippet */}
                <div className="bg-ivory/60 mt-4 rounded-xl p-4">
                  <p className="truncate text-xs text-[#4d5156]">
                    {siteHost}
                    {pageInfo[k].path === "/" ? "" : ` › ${pageInfo[k].path.slice(1)}`}
                  </p>
                  <p className="mt-1 line-clamp-1 text-lg leading-snug text-[#1a0dab] group-hover:underline">
                    {s.title || "No title"}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-[#4d5156]">
                    {s.description || "No description"}
                  </p>
                </div>
                <p className="text-ink/55 mt-3 text-xs">
                  {issues.length
                    ? `${issues.length} suggestion${issues.length === 1 ? "" : "s"} · ${issues[0].text}`
                    : "All checks pass"}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
