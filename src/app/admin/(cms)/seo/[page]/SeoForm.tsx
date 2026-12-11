"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { savePageSeo, type FormState } from "../../../actions";
import ImageUpload from "../../../components/ImageUpload";
import { Badge, Field, Icons, ui } from "../../../components/ui";
import { DESCRIPTION_RANGE, TITLE_RANGE, checkSeo } from "@/lib/cms/seo-check";
import type { PageKey, PageSeo } from "@/lib/cms/types";

function Counter({ n, range }: { n: number; range: readonly [number, number] }) {
  const tone =
    n === 0 ? "text-red-600" : n < range[0] || n > range[1] ? "text-amber-700" : "text-emerald-700";
  return (
    <span className={`text-xs tabular-nums ${tone}`}>
      {n} / {range[1]}
    </span>
  );
}

export default function SeoForm({
  page,
  path,
  siteUrl,
  initial,
}: {
  page: PageKey;
  path: string;
  siteUrl: string;
  initial: PageSeo;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    savePageSeo.bind(null, page),
    {},
  );
  const [s, setS] = useState({ ...initial, keywords: initial.keywords.join(", ") });
  const set = (k: keyof typeof s) => (e: { target: { value: string } }) =>
    setS((x) => ({ ...x, [k]: e.target.value }));
  const err = state.errors ?? {};
  const a11y = (k: string) => ({
    "aria-invalid": !!err[k] || undefined,
    "aria-describedby": err[k] ? `${k}-error` : undefined,
  });

  const keywords = s.keywords
    .split(/[,\n]/)
    .map((k) => k.trim())
    .filter(Boolean);
  const check = checkSeo({ ...s, keywords });
  const host = siteUrl.replace(/^https?:\/\//, "");

  const formatSchema = () => {
    try {
      setS((x) => ({ ...x, schema: JSON.stringify(JSON.parse(x.schema), null, 2) }));
    } catch {}
  };

  return (
    <form action={action} className="grid grid-cols-1 gap-6 lg:grid-cols-12" noValidate>
      <input type="hidden" name="ogImage" value={s.ogImage} />

      <div className="space-y-6 lg:col-span-8">
        <section className={`${ui.card} space-y-5 p-6`}>
          <h2 className="font-display text-2xl">Search engines</h2>
          <Field
            label="Meta title"
            htmlFor="title"
            hint="Shown as the blue link on Google and in the browser tab. 30–60 characters is ideal."
            error={err.title}
            counter={<Counter n={s.title.trim().length} range={TITLE_RANGE} />}
          >
            <input
              id="title"
              name="title"
              value={s.title}
              onChange={set("title")}
              className={ui.input}
              {...a11y("title")}
            />
          </Field>
          <Field
            label="Meta description"
            htmlFor="description"
            hint="The summary under the link on Google. 70–160 characters is ideal."
            error={err.description}
            counter={<Counter n={s.description.trim().length} range={DESCRIPTION_RANGE} />}
          >
            <textarea
              id="description"
              name="description"
              rows={3}
              value={s.description}
              onChange={set("description")}
              className={`${ui.input} resize-y`}
              {...a11y("description")}
            />
          </Field>
          <Field
            label="Target keywords"
            htmlFor="keywords"
            hint="Separate with commas, e.g. rose gold necklace Delhi, 22K gold necklace."
            error={err.keywords}
          >
            <textarea
              id="keywords"
              name="keywords"
              rows={2}
              value={s.keywords}
              onChange={set("keywords")}
              className={`${ui.input} resize-y`}
              {...a11y("keywords")}
            />
          </Field>
          {keywords.length > 0 && (
            <ul className="-mt-2 flex flex-wrap gap-1.5" aria-label="Keywords">
              {keywords.map((k) => (
                <li key={k}>
                  <Badge>{k}</Badge>
                </li>
              ))}
            </ul>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Canonical URL"
              htmlFor="canonical"
              hint={`Optional. Usually ${siteUrl}${path === "/" ? "" : path}`}
              error={err.canonical}
            >
              <input
                id="canonical"
                name="canonical"
                value={s.canonical}
                onChange={set("canonical")}
                placeholder={path}
                className={ui.input}
                {...a11y("canonical")}
              />
            </Field>
            <div>
              <span className={ui.label}>Visibility</span>
              <label className="border-ink/15 mt-2 flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5">
                <input
                  type="checkbox"
                  name="noIndex"
                  checked={s.noIndex}
                  onChange={(e) => setS((x) => ({ ...x, noIndex: e.target.checked }))}
                  className="accent-plum mt-0.5 size-4"
                />
                <span className="text-sm">
                  Hide from search engines
                  <span className="text-ink/50 block text-xs">
                    Adds “noindex”. Leave off for public pages.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </section>

        <section className={`${ui.card} space-y-4 p-6`}>
          <div>
            <h2 className="font-display text-2xl">Social sharing</h2>
            <p className="text-ink/60 mt-1 text-sm">
              The picture shown when this page is shared on WhatsApp, Facebook or X. Cropped to
              1200×630 and saved as a compressed WebP.
            </p>
          </div>
          <ImageUpload
            value={s.ogImage ? [s.ogImage] : []}
            onChange={(urls) => setS((x) => ({ ...x, ogImage: urls[0] ?? "" }))}
            max={1}
            kind="og"
            invalid={!!err.ogImage}
          />
          {err.ogImage && <p className={ui.error}>{err.ogImage}</p>}
        </section>

        <section className={`${ui.card} space-y-3 p-6`}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl">Structured data</h2>
            <button
              type="button"
              onClick={formatSchema}
              className="text-gold-deep text-sm font-medium hover:underline"
            >
              Format JSON
            </button>
          </div>
          <Field
            label="JSON-LD"
            htmlFor="schema"
            hint={
              <>
                Optional schema.org data, without the &lt;script&gt; tag. Check it with{" "}
                <a
                  href="https://search.google.com/test/rich-results"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Google’s Rich Results Test
                </a>
                .
              </>
            }
            error={err.schema}
          >
            <textarea
              id="schema"
              name="schema"
              rows={10}
              value={s.schema}
              onChange={set("schema")}
              spellCheck={false}
              placeholder='{ "@context": "https://schema.org", "@type": "JewelryStore", … }'
              className={`${ui.input} resize-y font-mono text-xs leading-relaxed`}
              {...a11y("schema")}
            />
          </Field>
        </section>
      </div>

      <aside className="lg:col-span-4">
        <div className="space-y-4 lg:sticky lg:top-10">
          <section className={`${ui.card} p-5`}>
            <p className="text-ink/55 text-xs font-semibold tracking-[0.14em] uppercase">
              Google preview
            </p>
            <div className="mt-3">
              <p className="truncate text-xs text-[#4d5156]">
                {host}
                {path === "/" ? "" : ` › ${path.slice(1)}`}
              </p>
              <p className="mt-1 line-clamp-2 text-lg leading-snug text-[#1a0dab]">
                {s.title || "Meta title"}
              </p>
              <p className="mt-1 line-clamp-3 text-sm text-[#4d5156]">
                {s.description || "Meta description"}
              </p>
            </div>
            {s.ogImage && (
              <>
                <p className="text-ink/55 mt-5 text-xs font-semibold tracking-[0.14em] uppercase">
                  Share preview
                </p>
                <div className="border-ink/10 mt-3 overflow-hidden rounded-xl border">
                  <div className="bg-sand relative aspect-[1200/630]">
                    <Image src={s.ogImage} alt="" fill sizes="320px" className="object-cover" />
                  </div>
                  <div className="bg-ivory/60 p-3">
                    <p className="text-ink/50 text-[0.7rem] uppercase">{host}</p>
                    <p className="line-clamp-1 text-sm font-semibold">{s.title}</p>
                  </div>
                </div>
              </>
            )}
          </section>

          <section className={`${ui.card} p-5`}>
            <div className="flex items-center justify-between">
              <p className="text-ink/55 text-xs font-semibold tracking-[0.14em] uppercase">
                Checklist
              </p>
              <Badge tone={check.status}>{check.score}%</Badge>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {check.notes.map((n) => (
                <li key={n.text} className="flex items-start gap-2">
                  {n.level === "good" ? (
                    <Icons.check className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Icons.alert
                      className={`mt-0.5 size-4 shrink-0 ${n.level === "bad" ? "text-red-600" : "text-amber-600"}`}
                    />
                  )}
                  <span className="text-ink/75">{n.text}</span>
                </li>
              ))}
            </ul>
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
          {state.message && !state.error && (
            <p
              role="status"
              key={state.at}
              className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              <Icons.check className="size-4" />
              {state.message}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className={`${ui.btn} ${ui.primary} w-full py-3`}
          >
            {pending ? "Saving…" : "Save SEO"}
          </button>
        </div>
      </aside>
    </form>
  );
}
