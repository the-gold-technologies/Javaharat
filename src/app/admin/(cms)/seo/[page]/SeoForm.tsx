"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { savePageSeo, type FormState } from "../../../actions";
import CustomSelect from "../../../components/CustomSelect";
import { useToast } from "../../../components/Toast";
import { Badge, Field, Icons, ui } from "../../../components/ui";
import { DESCRIPTION_RANGE, TITLE_RANGE } from "@/lib/cms/seo-check";
import type { HeroTag, PageKey, PageSeo } from "@/lib/cms/types";

const heroTagOptions = [
  { id: "h1", label: "H1 (Recommended standard title tag)" },
  { id: "h2", label: "H2 (Secondary section heading)" },
  { id: "h3", label: "H3 (Sub-section heading)" },
  { id: "h4", label: "H4 (Minor heading)" },
  { id: "h5", label: "H5 (Small heading)" },
  { id: "h6", label: "H6 (Smallest heading)" },
];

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
  const toast = useToast();
  const schemaFileRef = useRef<HTMLInputElement>(null);
  const [s, setS] = useState({ ...initial, keywords: initial.keywords.join(", ") });
  const set = (k: keyof typeof s) => (e: { target: { value: string } }) =>
    setS((x) => ({ ...x, [k]: e.target.value }));
  const err = state.errors ?? {};
  const a11y = (k: string) => ({
    "aria-invalid": !!err[k] || undefined,
  });

  useEffect(() => {
    if (!state.at) return;
    const fieldMsgs = Object.values(state.errors ?? {}).filter((m): m is string => Boolean(m));
    if (fieldMsgs.length) {
      fieldMsgs.forEach((m) => toast.error(m));
    } else if (state.error) {
      toast.error(state.error);
    } else if (state.message) {
      toast.success(state.message);
    }
  }, [state.at, state.error, state.errors, state.message, toast]);

  const keywords = s.keywords
    .split(/[,\n]/)
    .map((k) => k.trim())
    .filter(Boolean);

  const formatSchema = () => {
    if (!s.schema.trim()) return;
    try {
      setS((x) => ({ ...x, schema: JSON.stringify(JSON.parse(x.schema), null, 2) }));
      toast.success("JSON-LD formatted.");
    } catch (e) {
      toast.error(`Invalid JSON: ${(e as Error).message}`);
    }
  };

  const onUploadSchema = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      setS((x) => ({ ...x, schema: JSON.stringify(parsed, null, 2) }));
      toast.success(`Loaded ${file.name}`);
    } catch (e) {
      toast.error(`Invalid JSON file: ${(e as Error).message}`);
    }
  };

  const heroTagField = (
    <div>
      <label htmlFor="heroTag" className={ui.label}>
        Hero Headline Tag (SEO)
      </label>
      <div className="mt-2">
        <CustomSelect
          id="heroTag"
          name="heroTag"
          value={s.heroTag}
          options={heroTagOptions}
          onChange={(v) => setS((x) => ({ ...x, heroTag: v as HeroTag }))}
          ariaLabel="Hero headline tag"
        />
      </div>
      <p className={ui.hint}>
        Select the semantic HTML heading tag used for this page&apos;s hero title.
      </p>
    </div>
  );

  const schemaSection = (
    <section className={`${ui.card} space-y-4 p-6 sm:p-7`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
            <Icons.braces className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl">Structured Data (JSON-LD)</h2>
            <p className="text-ink/55 mt-0.5 text-xs">
              Organization schema or page-specific JSON-LD for rich search snippets.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            ref={schemaFileRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              void onUploadSchema(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => schemaFileRef.current?.click()}
            className={`${ui.btn} ${ui.secondary} rounded-xl px-3.5 py-2 text-xs`}
          >
            <Icons.upload className="size-3.5" /> Upload Schema (.json)
          </button>
          <button
            type="button"
            onClick={formatSchema}
            className="text-gold-deep cursor-pointer text-xs font-semibold hover:underline"
          >
            Format JSON
          </button>
        </div>
      </div>

      <Field
        label="JSON-LD Schema Markup"
        htmlFor="schema"
        hint="Raw JSON-LD object without <script> tags."
      >
        <textarea
          id="schema"
          name="schema"
          rows={7}
          value={s.schema}
          onChange={set("schema")}
          spellCheck={false}
          placeholder='{ "@context": "https://schema.org", "@type": "JewelryStore", … }'
          className={`${ui.input} resize-y font-mono text-xs leading-relaxed`}
          {...a11y("schema")}
        />
      </Field>
    </section>
  );

  return (
    <form id="seo-form" action={action} className="space-y-6" noValidate>
      <input type="hidden" name="ogImage" value={s.ogImage} />
      <input type="hidden" name="noIndex" value={s.noIndex ? "on" : ""} />

      {page === "home" ? (
        <>
          {/* 2-column top grid matching Global SEO */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* General Identity */}
            <section className={`${ui.card} space-y-5 p-6 sm:p-7`}>
              <div className="flex items-center gap-3.5">
                <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
                  <Icons.globe className="size-5" />
                </span>
                <h2 className="font-display text-2xl">General Identity</h2>
              </div>

              <Field
                label="Default Site Title"
                htmlFor="title"
                counter={<Counter n={s.title.trim().length} range={TITLE_RANGE} />}
              >
                <input
                  id="title"
                  name="title"
                  value={s.title}
                  onChange={set("title")}
                  placeholder="e.g. Jvaharat — Fine Jewellery | Rose Gold & 22K Gold"
                  className={ui.input}
                  {...a11y("title")}
                />
              </Field>

              <Field
                label="Default Site Description"
                htmlFor="description"
                counter={<Counter n={s.description.trim().length} range={DESCRIPTION_RANGE} />}
              >
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={s.description}
                  onChange={set("description")}
                  placeholder="A short summary of what your site is about."
                  className={`${ui.input} resize-y`}
                  {...a11y("description")}
                />
              </Field>

              {heroTagField}
            </section>

            {/* Tracking & Analytics */}
            <section className={`${ui.card} flex flex-col justify-between space-y-5 p-6 sm:p-7`}>
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icons.check className="size-5" />
                  </span>
                  <h2 className="font-display text-2xl">Tracking &amp; Analytics</h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Google Analytics ID" htmlFor="gaId">
                    <input
                      id="gaId"
                      name="gaId"
                      value={s.gaId}
                      onChange={set("gaId")}
                      placeholder="e.g. G-XXXXXXX"
                      className={ui.input}
                    />
                  </Field>
                  <Field label="GTM Container ID" htmlFor="gtmId">
                    <input
                      id="gtmId"
                      name="gtmId"
                      value={s.gtmId}
                      onChange={set("gtmId")}
                      placeholder="e.g. GTM-XXXXXXX"
                      className={ui.input}
                    />
                  </Field>
                </div>

                <Field label="Search Console Verification ID" htmlFor="searchConsoleId">
                  <input
                    id="searchConsoleId"
                    name="searchConsoleId"
                    value={s.searchConsoleId}
                    onChange={set("searchConsoleId")}
                    placeholder="Enter the google-site-verification code"
                    className={ui.input}
                  />
                </Field>

                <Field label="Canonical URL" htmlFor="canonical">
                  <input
                    id="canonical"
                    name="canonical"
                    value={s.canonical}
                    onChange={set("canonical")}
                    placeholder={siteUrl}
                    className={ui.input}
                    {...a11y("canonical")}
                  />
                </Field>

                <Field
                  label="Target Keywords"
                  htmlFor="keywords"
                  hint="Separate with commas or new lines."
                >
                  <textarea
                    id="keywords"
                    name="keywords"
                    rows={2}
                    value={s.keywords}
                    onChange={set("keywords")}
                    placeholder="rose gold, 22K gold, Delhi"
                    className={`${ui.input} resize-y`}
                    {...a11y("keywords")}
                  />
                </Field>

                {keywords.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Keywords">
                    {keywords.map((k) => (
                      <li key={k}>
                        <Badge>{k}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>

          {/* Custom Code Injection */}
          <section className={`${ui.card} space-y-5 p-6 sm:p-7`}>
            <div className="flex items-center gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-700">
                <Icons.code className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl">Custom Code Injection</h2>
                <p className="text-ink/55 mt-0.5 text-xs">
                  Paste one or multiple &lt;script&gt; tags separated by Enter / blank lines.
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Field
                label="Custom Header Scripts (<head>)"
                htmlFor="headScripts"
                hint="Multiple scripts supported — separate tags with Enter."
              >
                <textarea
                  id="headScripts"
                  name="headScripts"
                  rows={5}
                  value={s.headScripts}
                  onChange={set("headScripts")}
                  spellCheck={false}
                  placeholder={'<script>...</script>\n\n<script src="..."></script>'}
                  className={`${ui.input} resize-y font-mono text-xs leading-relaxed`}
                />
              </Field>
              <Field
                label="Custom Footer Scripts (Before </body>)"
                htmlFor="bodyScripts"
                hint="Multiple scripts supported — separate tags with Enter."
              >
                <textarea
                  id="bodyScripts"
                  name="bodyScripts"
                  rows={5}
                  value={s.bodyScripts}
                  onChange={set("bodyScripts")}
                  spellCheck={false}
                  placeholder={'<script>...</script>\n\n<script src="..."></script>'}
                  className={`${ui.input} resize-y font-mono text-xs leading-relaxed`}
                />
              </Field>
            </div>
          </section>

          {schemaSection}
        </>
      ) : (
        <>
          {/* Per-page Search Engine Meta Card */}
          <section className={`${ui.card} space-y-5 p-6 sm:p-7`}>
            <div className="flex items-center gap-3.5">
              <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
                <Icons.search className="size-5" />
              </span>
              <h2 className="font-display text-2xl">Search Engine Meta</h2>
            </div>

            <Field
              label="Meta Title (Browser Tab)"
              htmlFor="title"
              counter={<Counter n={s.title.trim().length} range={TITLE_RANGE} />}
            >
              <input
                id="title"
                name="title"
                value={s.title}
                onChange={set("title")}
                placeholder={`e.g. ${path} | Jvaharat`}
                className={ui.input}
                {...a11y("title")}
              />
            </Field>

            <Field
              label="Meta Description"
              htmlFor="description"
              counter={<Counter n={s.description.trim().length} range={DESCRIPTION_RANGE} />}
            >
              <textarea
                id="description"
                name="description"
                rows={4}
                value={s.description}
                onChange={set("description")}
                placeholder="A compelling summary for search result snippets (keep under 160 chars)."
                className={`${ui.input} resize-y`}
                {...a11y("description")}
              />
            </Field>

            <Field label="Canonical URL" htmlFor="canonical">
              <input
                id="canonical"
                name="canonical"
                value={s.canonical}
                onChange={set("canonical")}
                placeholder={`${siteUrl}${path}`}
                className={ui.input}
                {...a11y("canonical")}
              />
            </Field>

            <Field
              label="Target Keywords"
              htmlFor="keywords"
              hint="Separate with commas or new lines."
            >
              <textarea
                id="keywords"
                name="keywords"
                rows={2}
                value={s.keywords}
                onChange={set("keywords")}
                placeholder="e.g. cocktail rings, rose gold necklaces"
                className={`${ui.input} resize-y`}
                {...a11y("keywords")}
              />
            </Field>

            {keywords.length > 0 && (
              <ul className="-mt-1 flex flex-wrap gap-1.5" aria-label="Keywords">
                {keywords.map((k) => (
                  <li key={k}>
                    <Badge>{k}</Badge>
                  </li>
                ))}
              </ul>
            )}

            {heroTagField}
          </section>

          {schemaSection}
        </>
      )}

      {pending && <p className="text-ink/50 text-right text-xs">Saving SEO settings…</p>}
    </form>
  );
}
