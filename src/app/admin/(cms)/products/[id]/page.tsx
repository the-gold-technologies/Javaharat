import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getCategories } from "@/lib/cms/content";
import { db } from "@/lib/db";
import { Icons, PageHeader } from "../../../components/ui";
import ProductForm from "../ProductForm";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [p, categories] = await Promise.all([
    db.product.findUnique({ where: { id } }),
    getCategories(),
  ]);
  if (!p) notFound();

  return (
    <div className="space-y-6">
      <Link
        href="/admin/products"
        className="text-ink/55 hover:text-ink inline-flex items-center gap-1 text-sm"
      >
        <Icons.left className="size-4" /> All products
      </Link>
      <PageHeader
        eyebrow={p.code}
        title={p.name}
        description="Changes go live on the website as soon as you save."
      />
      <ProductForm
        key={p.updatedAt.toISOString()}
        id={p.id}
        categories={categories}
        initial={{
          code: p.code,
          name: p.name,
          category: p.category,
          metal: p.metal,
          price: p.price,
          images: p.images,
          menuFeatured: p.menuFeatured,
        }}
      />
    </div>
  );
}
