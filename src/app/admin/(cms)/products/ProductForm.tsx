"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import {
  categoryName,
  formatPrice,
  metalSuggestions,
  type Category,
} from "@/data/products";
import { saveProduct, type FormState } from "../../actions";
import CustomSelect, { type SelectOption } from "../../components/CustomSelect";
import ImageUpload from "../../components/ImageUpload";
import { useToast } from "../../components/Toast";
import { Field, ui } from "../../components/ui";

export type ProductValues = {
  code: string;
  name: string;
  category: string;
  metal: string;
  price: number | null;
  images: string[];
  menuFeatured?: boolean;
};

const empty: ProductValues = {
  code: "",
  name: "",
  category: "",
  metal: "",
  price: null,
  images: [],
  menuFeatured: false,
};

export default function ProductForm({
  id,
  initial = empty,
  categories = [],
}: {
  id: string | null;
  initial?: ProductValues;
  categories?: Category[];
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveProduct.bind(null, id),
    {},
  );
  const toast = useToast();
  const [v, setV] = useState({
    ...initial,
    price: initial.price == null ? "" : String(initial.price),
    menuFeatured: Boolean(initial.menuFeatured),
  });
  const [images, setImages] = useState(initial.images);

  useEffect(() => {
    if (!state.at) return;
    const fieldMsgs = Object.values(state.errors ?? {}).filter((m): m is string => Boolean(m));
    if (fieldMsgs.length) {
      fieldMsgs.forEach((m) => toast.error(m));
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state.at, state.error, state.errors, toast]);

  const collectionOptions: SelectOption[] = [
    ...(!v.category ? [{ id: "", label: "Select a collection" }] : []),
    ...categories.map((c) => ({ id: c.id, label: c.name })),
    ...(initial.category && !categories.some((c) => c.id === initial.category)
      ? [{ id: initial.category, label: categoryName(initial.category) }]
      : []),
  ];

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((x) => ({ ...x, [k]: e.target.value }));
  const err = state.errors ?? {};
  const a11y = (k: string) => ({
    "aria-invalid": !!err[k] || undefined,
  });
  const price = /^\d+$/.test(v.price.replace(/[,\s₹]/g, ""))
    ? Number(v.price.replace(/[,\s₹]/g, ""))
    : undefined;

  return (
    <form action={action} className="grid grid-cols-1 gap-6 lg:grid-cols-12" noValidate>
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <div className="space-y-6 lg:col-span-8">
        <section className={`${ui.card} space-y-5 p-6`}>
          <h2 className="font-display text-2xl">Details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Product code"
              htmlFor="code"
              hint="Shown on the site and in WhatsApp enquiries."
            >
              <input
                id="code"
                name="code"
                value={v.code}
                onChange={(e) => setV((x) => ({ ...x, code: e.target.value.toUpperCase() }))}
                placeholder="H-LR3445"
                autoComplete="off"
                spellCheck={false}
                required
                className={`${ui.input} font-mono uppercase`}
                {...a11y("code")}
              />
            </Field>
            <Field label="Name" htmlFor="name">
              <input
                id="name"
                name="name"
                value={v.name}
                onChange={set("name")}
                placeholder="Cocktail Ring"
                required
                className={ui.input}
                {...a11y("name")}
              />
            </Field>
            <Field label="Collection" htmlFor="category">
              <CustomSelect
                id="category"
                name="category"
                ariaLabel="Collection"
                value={v.category}
                options={collectionOptions}
                onChange={(category) => setV((x) => ({ ...x, category }))}
                invalid={!!err.category}
              />
            </Field>
            <Field label="Metal & purity" htmlFor="metal">
              <input
                id="metal"
                name="metal"
                list="metals"
                value={v.metal}
                onChange={set("metal")}
                placeholder="14K Rose Gold"
                required
                className={ui.input}
                {...a11y("metal")}
              />
              <datalist id="metals">
                {metalSuggestions.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </Field>
            <Field label="Price (₹)" htmlFor="price" hint="Leave empty to show “Price on Request”.">
              <input
                id="price"
                name="price"
                inputMode="numeric"
                value={v.price}
                onChange={set("price")}
                placeholder="Price on Request"
                className={ui.input}
                {...a11y("price")}
              />
            </Field>
            <div className="sm:col-span-2">
              <span className={ui.label}>Products hover dropdown</span>
              <label className="border-ink/15 mt-2 flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5">
                <input
                  type="checkbox"
                  name="menuFeatured"
                  checked={v.menuFeatured}
                  onChange={(e) => setV((x) => ({ ...x, menuFeatured: e.target.checked }))}
                  className="accent-plum mt-0.5 size-4"
                />
                <span className="text-sm">
                  Show this piece as the collection cover on hover
                  <span className="text-ink/50 block text-xs">
                    Displayed in the 3-collection “Products” dropdown in the website header.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </section>

        <section className={`${ui.card} p-6`}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl">Photos</h2>
            <span className="text-ink/50 text-xs">
              {images.length} / 5 · portrait 2:3 works best
            </span>
          </div>
          <p className="text-ink/60 mt-1 mb-4 text-sm">
            The first photo is the main one. Upload up to 5 photos; each is compressed and saved as
            a WebP of a few hundred KB.
          </p>
          <ImageUpload
            value={images}
            onChange={setImages}
            max={5}
            kind="product"
            invalid={!!err.images}
          />
        </section>
      </div>

      <aside className="lg:col-span-4">
        <div className="space-y-4 lg:sticky lg:top-10">
          <section className={`${ui.card} p-5`}>
            <p className="text-ink/55 text-xs font-semibold tracking-[0.14em] uppercase">
              Preview on the site
            </p>
            <div className="bg-ivory mt-4 p-4">
              <div className="bg-sand relative aspect-[3/4] overflow-hidden">
                {images[0] ? (
                  <Image src={images[0]} alt="" fill sizes="320px" className="object-cover" />
                ) : (
                  <span className="text-ink/40 grid size-full place-items-center text-xs">
                    No photo yet
                  </span>
                )}
                {v.code && (
                  <span className="bg-ivory/90 absolute top-3 left-3 px-2 py-1 text-[0.62rem] tracking-[0.2em] uppercase">
                    {v.code}
                  </span>
                )}
              </div>
              <h3 className="font-display mt-4 text-2xl leading-tight">
                {v.name || "Product name"}
              </h3>
              <p className="text-stone mt-1 text-sm">{v.metal || "Metal & purity"}</p>
              <p className="text-gold mt-2 text-xs tracking-[0.15em] uppercase">
                {formatPrice(price)}
              </p>
            </div>
          </section>

          <div className="flex gap-2">
            <Link href="/admin/products" className={`${ui.btn} ${ui.secondary} flex-1`}>
              Cancel
            </Link>
            <button type="submit" disabled={pending} className={`${ui.btn} ${ui.primary} flex-[2]`}>
              {pending ? "Saving…" : id ? "Save changes" : "Add product"}
            </button>
          </div>
        </div>
      </aside>
    </form>
  );
}
