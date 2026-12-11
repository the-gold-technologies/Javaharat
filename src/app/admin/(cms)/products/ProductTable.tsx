"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { categories, categoryName, formatPrice, type CategoryId } from "@/data/products";
import { deleteProduct, moveProduct } from "../../actions";
import { Badge, Icons, ui } from "../../components/ui";

type Row = {
  id: string;
  code: string;
  name: string;
  category: string;
  metal: string;
  price: number | null;
  images: string[];
};

export default function ProductTable({
  products,
  initialCategory,
}: {
  products: Row[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>(
    categories.some((c) => c.id === initialCategory) ? initialCategory! : "all",
  );
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState<Row | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!q || `${p.code} ${p.name} ${p.metal}`.toLowerCase().includes(q)),
    );
  }, [products, query, cat]);
  const filtered = shown.length !== products.length;

  const askDelete = (p: Row) => {
    setConfirm(p);
    dialog.current?.showModal();
  };

  return (
    <div className={ui.card}>
      <div className="border-ink/8 flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative md:w-80">
          <Icons.search className="text-ink/40 pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search code, name or metal"
            aria-label="Search products"
            className={`${ui.input} mt-0 pl-10`}
          />
        </div>
        <div role="group" aria-label="Filter by collection" className="flex flex-wrap gap-1.5">
          {[{ id: "all", name: "All" }, ...categories].map((c) => {
            const n =
              c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
            const on = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(c.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors ${on ? "bg-plum text-ivory" : "bg-ink/5 text-ink/70 hover:bg-ink/10"}`}
              >
                {c.name} <span className={on ? "text-gold-soft" : "text-ink/40"}>{n}</span>
              </button>
            );
          })}
        </div>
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
        <div className="overflow-x-auto">
          <table className={`w-full text-left text-sm ${pending ? "opacity-60" : ""}`}>
            <thead className="text-ink/50 text-xs tracking-[0.12em] uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Piece
                </th>
                <th scope="col" className="hidden px-4 py-3 font-semibold md:table-cell">
                  Collection
                </th>
                <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">
                  Price
                </th>
                <th scope="col" className="hidden px-4 py-3 font-semibold lg:table-cell">
                  Photos
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-ink/6 divide-y">
              {shown.map((p) => {
                const index = products.indexOf(p);
                return (
                  <tr key={p.id} className="hover:bg-ivory/50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="group flex items-center gap-3.5"
                      >
                        <span className="bg-sand relative h-16 w-12 shrink-0 overflow-hidden rounded-lg">
                          {p.images[0] && (
                            <Image
                              src={p.images[0]}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="group-hover:text-gold-deep block font-medium">
                            {p.name}
                          </span>
                          <span className="text-ink/55 block text-xs">
                            <span className="font-mono">{p.code}</span> · {p.metal}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="text-ink/70 hidden px-4 py-3 md:table-cell">
                      {categoryName(p.category as CategoryId)}
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      {p.price == null ? <Badge>On request</Badge> : formatPrice(p.price)}
                    </td>
                    <td className="hidden px-4 py-3 lg:table-cell">
                      <Badge tone={p.images.length >= 2 ? "good" : "warn"}>
                        {p.images.length} / 3
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-0.5">
                        {!filtered && (
                          <>
                            <button
                              type="button"
                              disabled={pending || index === 0}
                              onClick={() => start(() => moveProduct(p.id, -1))}
                              aria-label={`Move ${p.code} up`}
                              className={`${ui.iconBtn}`}
                            >
                              <Icons.up className="size-4" />
                            </button>
                            <button
                              type="button"
                              disabled={pending || index === products.length - 1}
                              onClick={() => start(() => moveProduct(p.id, 1))}
                              aria-label={`Move ${p.code} down`}
                              className={`${ui.iconBtn}`}
                            >
                              <Icons.down className="size-4" />
                            </button>
                          </>
                        )}
                        <Link
                          href={`/admin/products/${p.id}`}
                          aria-label={`Edit ${p.code}`}
                          className={`${ui.iconBtn}`}
                        >
                          <Icons.edit className="size-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => askDelete(p)}
                          aria-label={`Delete ${p.code}`}
                          className={`${ui.iconBtn} text-red-600 hover:bg-red-50 hover:text-red-700`}
                        >
                          <Icons.trash className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered && (
            <p className="border-ink/8 text-ink/50 border-t px-4 py-3 text-xs">
              Clear the search and choose “All” to change the order.
            </p>
          )}
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setConfirm(null)}
        className="text-ink backdrop:bg-plum/60 m-auto w-[min(28rem,92vw)] rounded-2xl bg-white p-0 shadow-2xl"
      >
        {confirm && (
          <form action={deleteProduct.bind(null, confirm.id)} className="p-6">
            <h2 className="font-display text-3xl">Delete {confirm.code}?</h2>
            <p className="text-ink/65 mt-2 text-sm">
              “{confirm.name}” will be removed from the website straight away, and its uploaded
              photos deleted. This can’t be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => dialog.current?.close()}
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
      </dialog>
    </div>
  );
}
