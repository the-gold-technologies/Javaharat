"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useOptimistic, useRef, useState, useTransition } from "react";
import { gsap } from "@/lib/gsap";
import { allCategories, formatPrice, type Category } from "@/data/products";
import {
  createCategory,
  deleteCategory,
  deleteProduct,
  moveProduct,
  setMenuFeatured,
} from "../../actions";
import CustomSelect from "../../components/CustomSelect";
import { useToast } from "../../components/Toast";
import { Badge, Icons, ui } from "../../components/ui";

type Row = {
  id: string;
  code: string;
  name: string;
  category: string;
  metal: string;
  price: number | null;
  images: string[];
  menuFeatured?: boolean;
};

const PAGE_SIZE = 12;

export default function ProductTable({
  products: initialProducts,
  categories: initialCategories,
  initialCategory,
}: {
  products: Row[];
  categories: Category[];
  initialCategory?: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const [products, applyOptimistic] = useOptimistic<
    Row[],
    { id: string; category: string; next: boolean }
  >(initialProducts, (prev, { id, category, next }) =>
    prev.map((item) =>
      item.id === id
        ? { ...item, menuFeatured: next }
        : item.category === category && next
          ? { ...item, menuFeatured: false }
          : item,
    ),
  );

  const [baseCats, setBaseCats] = useState<Category[]>(initialCategories);
  const collections = useMemo(() => allCategories(products, baseCats), [products, baseCats]);
  const nameOf = (id: string) =>
    !id ? "No collection" : (collections.find((c) => c.id === id)?.name ?? id);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>(
    collections.some((c) => c.id === initialCategory) ? initialCategory! : "all",
  );
  const [page, setPage] = useState(1);
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState<
    | { kind: "product"; row: Row }
    | { kind: "collection"; id: string; name: string; count: number }
    | null
  >(null);
  const [deleteColProducts, setDeleteColProducts] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (confirm && !d.open) {
      d.showModal();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          d,
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" },
        );
      }
    } else if (!confirm && d.open) {
      d.close();
    }
  }, [confirm]);

  const closeConfirm = () => {
    const d = dialog.current;
    if (!d?.open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setConfirm(null);
      return;
    }
    gsap.to(d, {
      opacity: 0,
      y: 10,
      scale: 0.97,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => setConfirm(null),
    });
  };

  const handleCreateCollection = async (rawName: string) => {
    const res = await createCategory(rawName);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setBaseCats((prev) =>
      prev.some((c) => c.id === res.category.id) ? prev : [...prev, res.category],
    );
    toast.success(`Collection “${res.category.name}” added.`);
    return res.category.id;
  };

  const askDeleteCollection = (id: string) => {
    const count = products.filter((p) => p.category === id).length;
    setDeleteColProducts(false);
    setConfirm({ kind: "collection", id, name: nameOf(id), count });
  };

  const confirmDeleteCollection = async () => {
    if (confirm?.kind !== "collection") return;
    const { id } = confirm;
    const res = await deleteCategory(id, deleteColProducts);
    closeConfirm();
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setBaseCats((prev) => prev.filter((c) => c.id !== id));
    if (cat === id) {
      setCat("all");
      setPage(1);
    }
    if (res.deletedProducts > 0) {
      toast.success(
        `Collection and ${res.deletedProducts} product${res.deletedProducts === 1 ? "" : "s"} deleted.`,
      );
    } else if (res.unassigned > 0) {
      toast.success(
        `Collection deleted. ${res.unassigned} product${res.unassigned === 1 ? "" : "s"} now have no collection.`,
      );
    } else {
      toast.success("Collection deleted.");
    }
  };

  const filterOptions = useMemo(
    () => [
      { id: "all", label: "All collections", count: products.length },
      ...collections.map((c) => ({
        id: c.id,
        label: c.name,
        count: products.filter((p) => p.category === c.id).length,
      })),
    ],
    [collections, products],
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || `${p.code} ${p.name} ${p.metal}`.toLowerCase().includes(q)),
    );
    // Show starred menu-cover products first (first row)
    return [...list].sort((a, b) => (b.menuFeatured ? 1 : 0) - (a.menuFeatured ? 1 : 0));
  }, [products, query, cat]);
  const filtered = shown.length !== products.length;

  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const paged = shown.slice(startIdx, startIdx + PAGE_SIZE);

  const askDelete = (p: Row) => {
    setConfirm({ kind: "product", row: p });
  };

  const toggleMenuCover = (p: Row) => {
    const next = !p.menuFeatured;
    start(async () => {
      applyOptimistic({ id: p.id, category: p.category, next });
      await setMenuFeatured(p.id);
      router.refresh();
      toast.success(
        next
          ? `Set ${p.code} as ${nameOf(p.category)} dropdown cover.`
          : `Removed ${p.code} from Products dropdown cover.`,
      );
    });
  };

  return (
    <div className={ui.card}>
      <div className="border-ink/8 flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-80">
          <Icons.search className="text-ink/40 pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search code, name or metal"
            aria-label="Search products"
            className={`${ui.input} mt-0 pl-10`}
          />
        </div>
        <CustomSelect
          ariaLabel="Filter by collection"
          value={cat}
          options={filterOptions}
          onChange={(next) => {
            setCat(next);
            setPage(1);
          }}
          allowCreate
          onCreate={handleCreateCollection}
          canDeleteOption={(opt) => opt.id !== "all"}
          onDeleteOption={askDeleteCollection}
          className="sm:w-72 [&>button]:mt-0"
        />
      </div>

      {shown.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-display text-2xl">No products found</p>
          <p className="text-ink/55 mt-1 text-sm">
            {products.length
              ? "Try another search or collection."
              : "Add the first piece to the catalogue."}
          </p>
        </div>
      ) : (
        <div>
          <ul
            className={`grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${pending ? "opacity-60" : ""}`}
          >
            {paged.map((p) => {
              const index = products.indexOf(p);
              const isMenuCover = Boolean(p.menuFeatured);
              return (
                <li
                  key={p.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-md ${
                    isMenuCover
                      ? "border-gold/60 bg-ivory ring-gold/25 ring-1"
                      : "border-ink/10 bg-ivory/40"
                  }`}
                >
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="group bg-sand relative aspect-[5/4] overflow-hidden"
                  >
                    {p.images[0] ? (
                      <Image
                        src={p.images[0]}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 94vw"
                        className="object-cover object-[50%_40%] transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-ink/40 grid size-full place-items-center text-xs">
                        No photo
                      </span>
                    )}
                    <span className="text-ink absolute top-2.5 left-2.5 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[0.65rem] font-semibold tracking-wider uppercase backdrop-blur-sm">
                      {p.code}
                    </span>
                    <span className="absolute top-2.5 right-2.5">
                      <Badge tone={p.images.length >= 2 ? "good" : "warn"}>
                        {p.images.length} / 5
                      </Badge>
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-3">
                    <Link
                      href={`/admin/products/${p.id}`}
                      className="hover:text-gold-deep truncate text-sm font-medium leading-snug"
                    >
                      {p.name}
                    </Link>
                    <p className="text-ink/55 mt-0.5 truncate text-xs">{p.metal}</p>

                    <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                      <span className="text-ink/65 truncate">{nameOf(p.category)}</span>
                      <span className="shrink-0">
                        {p.price == null ? (
                          <Badge>On request</Badge>
                        ) : (
                          <span className="text-gold-deep font-semibold">
                            {formatPrice(p.price)}
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="border-ink/8 mt-2.5 flex items-center justify-between border-t pt-2">
                      <div className="flex items-center gap-0.5">
                        {!filtered && (
                          <>
                            <button
                              type="button"
                              disabled={pending || index === 0}
                              onClick={() => start(() => moveProduct(p.id, -1))}
                              aria-label={`Move ${p.code} earlier`}
                              className={`${ui.iconBtn} size-8`}
                            >
                              <Icons.left className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={pending || index === products.length - 1}
                              onClick={() => start(() => moveProduct(p.id, 1))}
                              aria-label={`Move ${p.code} later`}
                              className={`${ui.iconBtn} size-8`}
                            >
                              <Icons.right className="size-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => toggleMenuCover(p)}
                          aria-label={
                            isMenuCover
                              ? `Remove ${p.code} as menu dropdown cover`
                              : `Set ${p.code} as menu dropdown cover`
                          }
                          title={
                            isMenuCover
                              ? "Shown in Products hover dropdown"
                              : "Use as Products hover dropdown cover"
                          }
                          className={`${ui.iconBtn} size-8 ${isMenuCover ? "bg-gold/15 text-gold hover:bg-gold/25 hover:text-gold-deep" : ""}`}
                        >
                          <Icons.star
                            className="size-3.5"
                            fill={isMenuCover ? "currentColor" : "none"}
                          />
                        </button>
                        <Link
                          href={`/admin/products/${p.id}`}
                          aria-label={`Edit ${p.code}`}
                          className={`${ui.iconBtn} size-8`}
                        >
                          <Icons.edit className="size-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => askDelete(p)}
                          aria-label={`Delete ${p.code}`}
                          className={`${ui.iconBtn} size-8 text-red-600 hover:bg-red-50 hover:text-red-700`}
                        >
                          <Icons.trash className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Pagination & order note */}
          <div className="border-ink/8 flex flex-col items-center justify-between gap-3 border-t px-4 py-3 text-xs sm:flex-row">
            <p className="text-ink/55">
              Showing {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, shown.length)} of {shown.length}
              {filtered && " · Clear search and choose “All collections” to reorder."}
            </p>
            {totalPages > 1 && (
              <nav aria-label="Products pagination" className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="border-ink/15 text-ink hover:border-ink/40 cursor-pointer rounded-full border px-3 py-1.5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-current={n === currentPage ? "page" : undefined}
                    onClick={() => setPage(n)}
                    className={`size-8 cursor-pointer rounded-full font-medium transition-colors ${
                      n === currentPage
                        ? "bg-plum text-ivory"
                        : "text-ink/70 hover:bg-ink/8 hover:text-ink"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="border-ink/15 text-ink hover:border-ink/40 cursor-pointer rounded-full border px-3 py-1.5 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setConfirm(null)}
        onClick={(e) => e.target === e.currentTarget && closeConfirm()}
        className="text-ink backdrop:bg-plum/60 backdrop:backdrop-blur-[2px] m-auto w-[min(28rem,92vw)] rounded-2xl bg-white p-0 shadow-2xl"
      >
        {confirm?.kind === "product" && (
          <form action={deleteProduct.bind(null, confirm.row.id)} className="p-6">
            <h2 className="font-display text-3xl">Delete {confirm.row.code}?</h2>
            <p className="text-ink/65 mt-2 text-sm">
              “{confirm.row.name}” will be removed from the website straight away, and its uploaded
              photos deleted. This can’t be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeConfirm}
                className={`${ui.btn} ${ui.secondary}`}
              >
                Cancel
              </button>
              <button type="submit" className={`${ui.btn} ${ui.danger}`}>
                Delete
              </button>
            </div>
          </form>
        )}
        {confirm?.kind === "collection" && (
          <div className="p-6">
            <h2 className="font-display text-3xl">Delete “{confirm.name}”?</h2>
            {confirm.count > 0 ? (
              <div className="mt-3 space-y-3">
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900">
                  <strong>Warning:</strong> {confirm.count} product
                  {confirm.count === 1 ? "" : "s"} currently belong to this collection. Deleting
                  this collection will <strong>not</strong> delete those products unless you check
                  the option below—their collection will simply be removed.
                </p>
                <label className="border-ink/12 hover:border-ink/25 flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors">
                  <input
                    type="checkbox"
                    checked={deleteColProducts}
                    onChange={(e) => setDeleteColProducts(e.target.checked)}
                    className="mt-0.5 size-4 accent-red-600"
                  />
                  <span>
                    <span className="text-ink font-medium">
                      Also delete {confirm.count} product{confirm.count === 1 ? "" : "s"} in this
                      collection
                    </span>
                    <span className="text-ink/55 block text-xs">
                      Permanently removes those products and their uploaded photos.
                    </span>
                  </span>
                </label>
              </div>
            ) : (
              <p className="text-ink/65 mt-2 text-sm">
                This collection will be removed from the CMS and website. This can’t be undone.
              </p>
            )}
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeConfirm}
                className={`${ui.btn} ${ui.secondary}`}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => start(confirmDeleteCollection)}
                className={`${ui.btn} ${ui.danger}`}
              >
                {pending ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
