import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { toPageSeo } from "@/lib/cms/content";
import { emptySeo, pageInfo, pageKeys } from "@/lib/cms/types";
import { db } from "@/lib/db";
import { PageHeader } from "../../components/ui";
import SeoManagerClient from "./SeoManagerClient";

export const metadata: Metadata = { title: "SEO Page Manager" };

export default async function SeoList({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [{ saved }, rows] = await Promise.all([searchParams, db.pageSeo.findMany()]);
  const byPage = new Map(rows.map((r) => [r.page, toPageSeo(r)]));

  const items = pageKeys.map((k) => {
    const s = byPage.get(k) ?? emptySeo;
    return {
      key: k,
      label: pageInfo[k].label,
      path: pageInfo[k].path,
      title: s.title,
      description: s.description,
      keywords: s.keywords,
      noIndex: s.noIndex,
    };
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Search & social"
        title="SEO Page Manager"
        description="Configure metadata, open graph cards, and indexing targets across all site pages."
      />
      <SeoManagerClient rows={items} saved={saved} />
    </div>
  );
}
