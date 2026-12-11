import type { PageSeo } from "./types";

/** Lengths search engines show in full (Google truncates longer ones). */
export const TITLE_RANGE = [30, 60] as const;
export const DESCRIPTION_RANGE = [70, 160] as const;

export type SeoNote = { level: "good" | "warn" | "bad"; text: string };

/** Quick health check of a page's SEO, shared by the dashboard and the SEO editor. */
export function checkSeo(
  s: Pick<PageSeo, "title" | "description" | "keywords" | "ogImage" | "noIndex" | "schema">,
) {
  const notes: SeoNote[] = [];
  const t = s.title.trim().length;
  const d = s.description.trim().length;

  if (s.noIndex) notes.push({ level: "bad", text: "Hidden from search engines (noindex is on)" });

  if (!t) notes.push({ level: "bad", text: "Meta title is missing" });
  else if (t < TITLE_RANGE[0])
    notes.push({ level: "warn", text: `Meta title is short (${t} characters)` });
  else if (t > TITLE_RANGE[1])
    notes.push({ level: "warn", text: `Meta title may be cut off (${t} characters)` });
  else notes.push({ level: "good", text: `Meta title length is good (${t})` });

  if (!d) notes.push({ level: "bad", text: "Meta description is missing" });
  else if (d < DESCRIPTION_RANGE[0])
    notes.push({ level: "warn", text: `Description is short (${d} characters)` });
  else if (d > DESCRIPTION_RANGE[1])
    notes.push({ level: "warn", text: `Description may be cut off (${d} characters)` });
  else notes.push({ level: "good", text: `Description length is good (${d})` });

  notes.push(
    s.ogImage
      ? { level: "good", text: "Social share image is set" }
      : { level: "warn", text: "No social share image (links shared on WhatsApp show no picture)" },
  );
  if (s.keywords.length)
    notes.push({ level: "good", text: `${s.keywords.length} target keyword(s)` });
  if (s.schema.trim()) notes.push({ level: "good", text: "Structured data (JSON-LD) is set" });

  const score = Math.round(
    (notes.filter((n) => n.level === "good").length / Math.max(notes.length, 1)) * 100,
  );
  const status: SeoNote["level"] = notes.some((n) => n.level === "bad")
    ? "bad"
    : notes.some((n) => n.level === "warn")
      ? "warn"
      : "good";
  return { notes, score, status };
}
