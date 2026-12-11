import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { getCategories } from "@/lib/cms/content";
import { Icons, PageHeader } from "../../../components/ui";
import ProductForm from "../ProductForm";

export const metadata: Metadata = { title: "Add product" };

export default async function NewProduct() {
  await requireAdmin();
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <Link
        href="/admin/products"
        className="text-ink/55 hover:text-ink inline-flex items-center gap-1 text-sm"
      >
        <Icons.left className="size-4" /> All products
      </Link>
      <PageHeader
        eyebrow="Catalogue"
        title="Add product"
        description="It appears on the website as soon as you save."
      />
      <ProductForm id={null} categories={categories} />
    </div>
  );
}
