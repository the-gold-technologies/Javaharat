"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useState } from "react";
import { categories, formatPrice, metalSuggestions } from "@/data/products";
import { saveProduct, type FormState } from "../../actions";
import ImageUpload from "../../components/ImageUpload";
import { Field, Icons, ui } from "../../components/ui";

export type ProductValues = {
  code: string;
  name: string;
  category: string;
  metal: string;
  price: number | null;
  images: string[];
};

const empty: ProductValues = {
  code: "",
  name: "",
  category: categories[0].id,
  metal: "",
  price: null,
  images: [],
};

export default function ProductForm({
  id,
  initial = empty,
}: {
  id: string | null;
  initial?: ProductValues;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    saveProduct.bind(null, id),
    {},
  );
  const [v, setV] = useState({
    ...initial,
    price: initial.price == null ? "" : String(initial.price),
  });
  const [images, setImages] = useState(initial.images);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((x) => ({ ...x, [k]: e.target.value }));
  const err = state.errors ?? {};
  const a11y = (k: string) => ({
    "aria-invalid": !!err[k] || undefined,
    "aria-describedby": err[k] ? `${k}-error` : undefined,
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
              error={err.code}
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
            <Field label="Name" htmlFor="name" error={err.name}>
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
            <Field label="Collection" htmlFor="category" error={err.category}>
              <select
                id="category"
                name="category"
                value={v.category}
                onChange={set("category")}
                className={ui.input}
                {...a11y("category")}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Metal & purity" htmlFor="metal" error={err.metal}>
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
            <Field
              label="Price (₹)"
              htmlFor="price"
              hint="Leave empty to show “Price on Request”."
              error={err.price}
            >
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
          </div>
        </section>

        <section className={`${ui.card} p-6`}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl">Photos</h2>
            <span className="text-ink/50 text-xs">
              {images.length} / 3 · portrait 2:3 works best
            </span>
          </div>
          <p className="text-ink/60 mt-1 mb-4 text-sm">
            The first photo is the main one. Each upload is compressed and saved as a WebP of a few
            hundred KB.
          </p>
          <ImageUpload
            value={images}
            onChange={setImages}
            max={3}
            kind="product"
            invalid={!!err.images}
            describedBy={err.images ? "images-error" : undefined}
          />
          {err.images && (
            <p id="images-error" className={ui.error}>
              {err.images}
            </p>
          )}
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

          {state.error && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <Icons.alert className="mt-0.5 size-4 shrink-0" />
              {state.error}
            </p>
          )}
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
