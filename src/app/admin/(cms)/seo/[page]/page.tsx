import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { toPageSeo } from "@/lib/cms/content";
import { defaultSeo } from "@/lib/cms/defaults";
import { isPageKey, pageInfo } from "@/lib/cms/types";
import { db } from "@/lib/db";
import { Icons, PageHeader } from "../../../components/ui";
import SeoForm from "./SeoForm";

export const metadata: Metadata = { title: "Edit SEO" };

export default async function EditSeo({ params }: { params: Promise<{ page: string }> }) {
  await requireAdmin();
  const { page } = await params;
  if (!isPageKey(page)) notFound();
  const row = await db.pageSeo.findUnique({ where: { page } });
  const info = pageInfo[page];

  return (
    <div className="space-y-6">
      <Link
        href="/admin/seo"
        className="text-ink/55 hover:text-ink inline-flex items-center gap-1 text-sm"
      >
        <Icons.left className="size-4" /> All pages
      </Link>
      <PageHeader
        eyebrow="SEO"
        title={`${info.label} page`}
        description={
          <>
            Search and social settings for{" "}
            <a
              href={info.path}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-deep font-medium hover:underline"
            >
              {info.path}
            </a>
            .
          </>
        }
      />
      <SeoForm
        page={page}
        path={info.path}
        siteUrl={(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")}
        initial={row ? toPageSeo(row) : defaultSeo[page]}
      />
    </div>
  );
}
