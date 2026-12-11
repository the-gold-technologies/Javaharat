import "server-only";
import { slugifyCategory, type CategoryId } from "@/data/products";
import { isOwnImageUrl } from "@/lib/cloudinary";
import { heroTags, type HeroTag, type PageSeo } from "./types";

export type FieldErrors = Partial<Record<string, string>>;
type Result<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

/** Launch photos in /public/products, or photos uploaded to this site's Cloudinary. */
export const isAllowedImage = (u: string) =>
  /^\/products\/[\w.-]+\.(jpe?g|png|webp)$/i.test(u) || isOwnImageUrl(u);

export type ProductInput = {
  code: string;
  name: string;
  category: CategoryId;
  metal: string;
  price: number | null;
  images: string[];
  menuFeatured: boolean;
};

export function parseProduct(f: FormData): Result<ProductInput> {
  const errors: FieldErrors = {};
  const code = text(f, "code").toUpperCase();
  const name = text(f, "name").replace(/\s+/g, " ");
  const category = slugifyCategory(text(f, "category"));
  const metal = text(f, "metal").replace(/\s+/g, " ");
  const priceRaw = text(f, "price").replace(/[,\s₹]/g, "");
  let images: unknown = [];
  try {
    images = JSON.parse(String(f.get("images") ?? "[]"));
  } catch {}

  if (!/^[A-Z0-9][A-Z0-9-]{1,31}$/.test(code))
    errors.code = "Use 2–32 letters, numbers or hyphens, e.g. H-LR3445.";
  if (name.length < 2 || name.length > 80) errors.name = "Enter a name of 2–80 characters.";
  if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(category))
    errors.category = "Choose or add a collection (2–40 characters).";
  if (metal.length < 2 || metal.length > 40) errors.metal = "Enter the metal, e.g. 14K Rose Gold.";

  let price: number | null = null;
  if (priceRaw) {
    if (!/^\d{1,9}$/.test(priceRaw) || Number(priceRaw) < 1)
      errors.price = "Enter a whole amount in rupees, or leave empty for “Price on Request”.";
    else price = Number(priceRaw);
  }

  const list = Array.isArray(images)
    ? images.filter((u): u is string => typeof u === "string")
    : [];
  if (list.length < 1) errors.images = "Add at least one photo.";
  else if (list.length > 5) errors.images = "Up to 5 photos per piece.";
  else if (!list.every(isAllowedImage))
    errors.images = "One of the photos is not from this site’s uploads.";
  else if (new Set(list).size !== list.length) errors.images = "The same photo is added twice.";

  const menuFeatured = f.get("menuFeatured") === "on";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      code,
      name,
      category: category as CategoryId,
      metal,
      price,
      images: list,
      menuFeatured,
    },
  };
}

export function parseSeo(f: FormData): Result<PageSeo> {
  const errors: FieldErrors = {};
  const title = text(f, "title").replace(/\s+/g, " ");
  const description = text(f, "description").replace(/\s+/g, " ");
  const keywords = [
    ...new Set(
      text(f, "keywords")
        .split(/[,\n]/)
        .map((k) => k.trim())
        .filter(Boolean),
    ),
  ];
  const canonical = text(f, "canonical");
  const ogImage = text(f, "ogImage");
  const noIndex = f.get("noIndex") === "on";
  const schemaRaw = text(f, "schema");
  const heroTagRaw = text(f, "heroTag");
  const heroTag: HeroTag = (heroTags as readonly string[]).includes(heroTagRaw)
    ? (heroTagRaw as HeroTag)
    : "h1";
  const gaId = text(f, "gaId");
  const gtmId = text(f, "gtmId");
  const searchConsoleId = text(f, "searchConsoleId");
  const headScripts = String(f.get("headScripts") ?? "").trim();
  const bodyScripts = String(f.get("bodyScripts") ?? "").trim();

  if (!title) errors.title = "The meta title is required.";
  else if (title.length > 120) errors.title = "Keep the title under 120 characters (60 is ideal).";
  if (description.length > 320)
    errors.description = "Keep the description under 320 characters (160 is ideal).";
  if (keywords.length > 20) errors.keywords = "Up to 20 keywords.";
  if (canonical && !/^(\/[^\s]*|https?:\/\/[^\s]+)$/.test(canonical))
    errors.canonical = "Use a path such as /products or a full https:// address.";
  if (ogImage && !isAllowedImage(ogImage) && !ogImage.startsWith("/"))
    errors.ogImage = "Upload the image here instead of pasting an address.";

  if (schemaRaw) {
    try {
      const schema: unknown = JSON.parse(schemaRaw);
      if (typeof schema !== "object" || schema === null)
        errors.schema = "JSON-LD must be an object { … } or a list [ … ].";
    } catch (e) {
      errors.schema = `Not valid JSON: ${(e as Error).message}`;
    }
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      title,
      description,
      keywords,
      canonical,
      ogImage,
      noIndex,
      schema: schemaRaw,
      heroTag,
      gaId,
      gtmId,
      searchConsoleId,
      headScripts,
      bodyScripts,
    },
  };
}
