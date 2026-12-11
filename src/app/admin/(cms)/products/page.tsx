import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { getCategories } from "@/lib/cms/content";
import { db } from "@/lib/db";
import FlashToast from "../../components/FlashToast";
import { Icons, PageHeader, ui } from "../../components/ui";
import ProductTable from "./ProductTable";

export const metadata: Metadata = { title: "Products" };

export default async function ProductsAdmin({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string; c?: string }>;
}) {
  await requireAdmin();
  const [{ saved, deleted, c }, rows, categories] = await Promise.all([
    searchParams,
    db.product.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
    getCategories(),
  ]);
  const products = rows.map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    category: p.category,
    metal: p.metal,
    price: p.price,
    images: p.images,
    menuFeatured: p.menuFeatured,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Pieces appear on the website in this order. Changes go live as soon as you save."
        actions={
          <Link href="/admin/products/new" className={`${ui.btn} ${ui.primary}`}>
            <Icons.plus className="size-4" /> Add product
          </Link>
        }
      />
      <FlashToast
        message={
          saved
            ? `${saved} saved — it’s live on the website.`
            : deleted
              ? `${deleted} deleted.`
              : null
        }
        clearUrl={c ? `/admin/products?c=${encodeURIComponent(c)}` : "/admin/products"}
      />
      <ProductTable products={products} categories={categories} initialCategory={c} />
    </div>
  );
}
