"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import type { CrawlConfig } from "@/lib/cms/content";
import { useToast } from "../../../components/Toast";
import { Icons, ui } from "../../../components/ui";
import { saveCrawlConfig } from "./actions";

export default function RobotsForm({ initial }: { initial: CrawlConfig }) {
  const router = useRouter();
  const toast = useToast();
  const xmlInputRef = useRef<HTMLInputElement>(null);
  const txtInputRef = useRef<HTMLInputElement>(null);

  const [sitemapEnabled, setSitemapEnabled] = useState(initial.sitemapEnabled);
  const [sitemapCustomContent, setSitemapCustomContent] = useState(initial.sitemapCustomContent);
  const [customXmlName, setCustomXmlName] = useState(
    initial.sitemapCustomContent.trim() ? "custom-sitemap.xml" : "",
  );
  const [robotsTxt, setRobotsTxt] = useState(initial.robotsTxt);
  const [pending, startTransition] = useTransition();

  const onXmlUpload = async (file: File | undefined) => {
    if (!file) return;
    if (
      !file.name.endsWith(".xml") &&
      file.type !== "text/xml" &&
      file.type !== "application/xml"
    ) {
      toast.error("Please upload a valid .XML file");
      return;
    }
    const text = await file.text();
    setSitemapCustomContent(text);
    setCustomXmlName(file.name);
    toast.success(`${file.name} imported successfully!`);
  };

  const onTxtUpload = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    setRobotsTxt(text);
    toast.success(`${file.name} imported into Robots.txt editor!`);
  };

  const clearCustomXml = () => {
    setSitemapCustomContent("");
    setCustomXmlName("");
    toast.info("Custom XML sitemap removed, using auto-generated version.");
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        await saveCrawlConfig({ sitemapEnabled, sitemapCustomContent, robotsTxt });
        router.push(`/admin/seo?saved=${encodeURIComponent("Sitemap & Robots.txt")}`);
      } catch {
        toast.error("Could not save settings. Please try again.");
      }
    });
  };

  return (
    <form id="robots-form" onSubmit={onSave} className="space-y-6">
      {/* 1. Live SEO Endpoints Card */}
      <section
        className={`${ui.card} flex flex-col justify-between gap-5 p-6 sm:p-7 md:flex-row md:items-center`}
      >
        <div>
          <p className="text-ink/45 text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
            Live SEO Endpoints
          </p>
          <p className="text-ink/55 mt-1 text-xs">
            These are crawled automatically by search bots like Googlebot. Click below to inspect
            your live files:
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            title="Inspect live sitemap.xml"
            className="border-ink/12 bg-ivory/60 text-ink hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all"
          >
            <Icons.check className="size-4 text-emerald-600" />
            <span>sitemap.xml</span>
            <Icons.external className="text-ink/40 size-3.5" />
          </a>

          <a
            href="/robots.txt"
            target="_blank"
            rel="noopener noreferrer"
            title="Inspect live robots.txt"
            className="border-ink/12 bg-ivory/60 text-ink hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all"
          >
            <Icons.check className="size-4 text-emerald-600" />
            <span>robots.txt</span>
            <Icons.external className="text-ink/40 size-3.5" />
          </a>
        </div>
      </section>

      {/* 2. Sitemap Options Card */}
      <section className={`${ui.card} space-y-5 p-6 sm:p-7`}>
        <div className="flex items-start gap-3.5">
          <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
            <Icons.seo className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl">Sitemap Options</h2>
            <p className="text-ink/55 mt-0.5 text-xs leading-relaxed">
              A sitemap tells search engines which pages and files you think are important in your
              site, and provides valuable information about them.
            </p>
          </div>
        </div>

        {/* Option 1: Generate sitemap.xml Toggle */}
        <div className="border-ink/8 bg-ivory/50 flex items-center justify-between gap-4 rounded-2xl border p-5">
          <div>
            <h3 className="text-ink text-sm font-semibold">Generate sitemap.xml</h3>
            <p className="text-ink/55 mt-0.5 text-xs">
              Automatically compiles static links and collections into a sitemap format.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={sitemapEnabled}
            onClick={() => setSitemapEnabled((v) => !v)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
              sitemapEnabled ? "bg-plum" : "bg-ink/20"
            }`}
          >
            <span
              className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${
                sitemapEnabled ? "translate-x-5.5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {/* Option 2: Custom Sitemap XML File Upload */}
        <div className="border-ink/8 bg-ivory/50 flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-ink text-sm font-semibold">Custom Sitemap XML File</h3>
            <p className="text-ink/55 mt-0.5 text-xs">
              Upload a custom XML sitemap to override the automatically generated version.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <input
              ref={xmlInputRef}
              type="file"
              accept=".xml,text/xml,application/xml"
              className="hidden"
              onChange={(e) => {
                void onXmlUpload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            {customXmlName && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                <span className="max-w-[140px] truncate">{customXmlName}</span>
                <button
                  type="button"
                  onClick={clearCustomXml}
                  title="Remove custom XML"
                  aria-label="Remove custom XML"
                  className="cursor-pointer rounded p-0.5 text-emerald-700 hover:text-red-600"
                >
                  <Icons.close className="size-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => xmlInputRef.current?.click()}
              className={`${ui.btn} ${ui.secondary} rounded-xl px-4 py-2 text-xs`}
            >
              <Icons.upload className="size-3.5" />
              <span>Upload .XML</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Robots.txt Rules Card */}
      <section className={`${ui.card} space-y-5 p-6 sm:p-7`}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="bg-plum/8 text-plum grid size-10 shrink-0 place-items-center rounded-2xl">
              <Icons.edit className="size-5" />
            </span>
            <h2 className="font-display text-2xl">Robots.txt Rules</h2>
          </div>

          <div>
            <input
              ref={txtInputRef}
              type="file"
              accept=".txt,text/plain"
              className="hidden"
              onChange={(e) => {
                void onTxtUpload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => txtInputRef.current?.click()}
              className={`${ui.btn} ${ui.secondary} rounded-xl px-4 py-2 text-xs`}
            >
              <Icons.upload className="size-3.5" />
              <span>Upload Rules (.txt)</span>
            </button>
          </div>
        </div>

        <p className="text-ink/55 -mt-2 text-xs leading-relaxed">
          Robots.txt file tells search engine crawlers which URLs the crawler can access on your
          site. This is used mainly to avoid overloading your site with requests.
        </p>

        <div className="space-y-2">
          <label htmlFor="robotsTxt" className="text-ink/75 block text-xs font-semibold lowercase">
            robots.txt rules
          </label>
          <textarea
            id="robotsTxt"
            rows={8}
            value={robotsTxt}
            onChange={(e) => setRobotsTxt(e.target.value)}
            spellCheck={false}
            placeholder={"User-agent: *\nAllow: /"}
            className={`${ui.input} bg-ivory/40 mt-0 resize-y font-mono text-xs leading-relaxed`}
          />
        </div>
      </section>

      {pending && <p className="text-ink/50 text-right text-xs">Saving changes…</p>}
    </form>
  );
}
