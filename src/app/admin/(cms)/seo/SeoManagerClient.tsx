"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useToast } from "../../components/Toast";
import { Badge, Icons, ui } from "../../components/ui";

export type SeoPageRowItem = {
  key: string;
  label: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  noIndex: boolean;
};

export default function SeoManagerClient({
  rows,
  saved,
}: {
  rows: SeoPageRowItem[];
  saved?: string;
}) {
  const toast = useToast();
  const toasted = useRef(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!saved || toasted.current) return;
    toasted.current = true;
    toast.success(`${saved} saved — it’s live on the site.`);
    window.history.replaceState(null, "", "/admin/seo");
  }, [saved, toast]);

  const titlesActive = useMemo(() => rows.filter((r) => r.title.trim().length > 0).length, [rows]);
  const descsActive = useMemo(
    () => rows.filter((r) => r.description.trim().length > 0).length,
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.label, r.path, r.title, r.description, ...r.keywords].join(" ").toLowerCase().includes(q),
    );
  }, [rows, query]);

  return (
    <div className="space-y-6">
      {/* 3 stat cards */}
      <ul className="grid gap-4 sm:grid-cols-3">
        <li className={`${ui.card} flex items-center gap-4 p-5`}>
          <span className="bg-plum/8 text-plum grid size-11 shrink-0 place-items-center rounded-2xl">
            <Icons.seo className="size-5" />
          </span>
          <div>
            <p className="font-display text-ink text-3xl leading-none font-medium">{rows.length}</p>
            <p className="text-ink/55 mt-1 text-xs">Total Site Routes</p>
          </div>
        </li>
        <li className={`${ui.card} flex items-center gap-4 p-5`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
            <Icons.check className="size-5" />
          </span>
          <div>
            <p className="font-display text-ink text-3xl leading-none font-medium">
              {titlesActive}
            </p>
            <p className="text-ink/55 mt-1 text-xs">Meta Titles Active</p>
          </div>
        </li>
        <li className={`${ui.card} flex items-center gap-4 p-5`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-700">
            <Icons.alert className="size-5" />
          </span>
          <div>
            <p className="font-display text-ink text-3xl leading-none font-medium">
              {descsActive}
            </p>
            <p className="text-ink/55 mt-1 text-xs">Meta Descriptions Active</p>
          </div>
        </li>
      </ul>

      {/* Search + table card */}
      <div className={`${ui.card} overflow-hidden`}>
        <div className="border-ink/8 flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Icons.search className="text-ink/40 pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, route, or meta keyword…"
              className={`${ui.input} mt-0 pl-9`}
            />
          </div>
          <p className="text-ink/50 text-xs">
            Showing {filtered.length} of {rows.length} items
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-ink/8 bg-ivory/60 text-ink/55 border-b text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
              <tr>
                <th className="w-12 px-4 py-3">#</th>
                <th className="px-4 py-3">Page / Section</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Route Path</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-ink/8 divide-y">
              {filtered.map((row, idx) => {
                const hasTitle = row.title.trim().length > 0;
                const hasDesc = row.description.trim().length > 0;
                return (
                  <tr key={row.key} className="transition-colors hover:bg-ivory/40">
                    <td className="text-ink/45 px-4 py-4 text-xs font-medium">{idx + 1}</td>
                    <td className="px-4 py-4">
                      <Link
                        href={`/admin/seo/${row.key}`}
                        className="text-ink font-semibold hover:underline"
                      >
                        {row.label}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone={hasTitle ? "good" : "warn"}>
                          TITLE {hasTitle ? "✓" : "—"}
                        </Badge>
                        <Badge tone={hasDesc ? "good" : "warn"}>
                          DESC {hasDesc ? "✓" : "—"}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="bg-ink/5 text-ink/65 inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-[0.08em] uppercase">
                        {row.key === "home" ? "Home Page" : "Main Page"}
                      </span>
                    </td>
                    <td className="text-ink/65 px-4 py-4 font-mono text-xs">{row.path}</td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/admin/seo/${row.key}`}
                        title={`Edit ${row.label} SEO`}
                        aria-label={`Edit ${row.label} SEO`}
                        className={ui.iconBtn}
                      >
                        <Icons.edit className="size-4" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
