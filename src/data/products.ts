export type CategoryId = string;

/** All product photos in /public/products are 1066×1600 (2:3 portrait). */
export const PHOTO = { width: 1066, height: 1600 } as const;

const img = (code: string) => `/products/${code}.jpg`;

export type Product = {
  code: string;
  name: string;
  category: CategoryId;
  metal: string;
  /** Leave undefined to show "Price on Request" (as per the data sheet). */
  price?: number;
  /** Main photo: a path inside /public, or a Cloudinary URL for photos uploaded in the CMS. */
  image: string;
  /** Extra shots of the same piece (max 4 — 5 photos in all), same kinds of paths as `image`. */
  more?: string[];
  /** Chosen in the CMS as the cover photo for its collection in the header dropdown. */
  menuFeatured?: boolean;
};

/** Seed entry: `photo` and `more` are the original Drive file names (kept for reference). */
type SeedProduct = Omit<Product, "more"> & { photo: string; more?: string[] };

export type Category = {
  id: CategoryId;
  name: string;
  line: string;
  cover: string;
};

/**
 * The pieces the site launched with. The live list is edited in the CMS (/admin) and read with
 * `getContent()`; this list seeds it, and editorial sections fall back to it when a piece they
 * feature is removed in the CMS (its photos stay in /public).
 *
 * Source: "Jewellery Website — Data Collection Sheet" › Products tab.
 * Names are title-cased from the sheet ("COCTAIL" typo corrected).
 * The sheet lists one "Necklace" category; it is split here by metal so the
 * 14K rose-gold pieces and 22K yellow-gold pieces read as collections.
 * Photos are renamed to the product code (per the sheet's photo guideline); extra shots are
 * saved as `<code>-2.jpg`, `<code>-3.jpg`, … in the order of `more`.
 */
const seedSheet: SeedProduct[] = [
  {
    code: "H-LR3445",
    name: "Cocktail Dual Finger Ring",
    category: "rings",
    metal: "14K Rose Gold",
    image: img("H-LR3445"),
    photo: "0C0A6603.jpg",
  },
  {
    code: "H-LR2364",
    name: "Cocktail Ring",
    category: "rings",
    metal: "14K Rose Gold",
    image: img("H-LR2364"),
    photo: "0C0A6739.jpg",
  },
  {
    code: "ALR619",
    name: "Cocktail Ring",
    category: "rings",
    metal: "14K Rose Gold",
    image: img("ALR619"),
    photo: "0C0A7074.jpg",
  },
  {
    code: "H-NS305",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("H-NS305"),
    photo: "0C0A6588.CR3-2.jpg",
    more: ["0C0A7123.jpg", "0C0A7182.jpg"],
  },
  {
    code: "H-NS344",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("H-NS344"),
    photo: "0C0A7082.jpg",
    more: ["0C0A7067.jpg", "0C0A7110.jpg"],
  },
  {
    code: "HNS550",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS550"),
    photo: "0C0A7279.jpg",
    more: ["0C0A7315.jpg", "0C0A7294.jpg"],
  },
  {
    code: "HNS588",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS588"),
    photo: "0C0A7412.jpg",
    more: ["0C0A7416.jpg", "0C0A7366.jpg"],
  },
  {
    code: "H-NS355",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("H-NS355"),
    photo: "0C0A7426.jpg",
    more: ["0C0A7431.jpg", "0C0A7439.jpg"],
  },
  {
    code: "ONS52",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("ONS52"),
    photo: "0C0A7533.jpg",
    more: ["0C0A7482.jpg", "0C0A7494.jpg"],
  },
  {
    code: "HNS597",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS597"),
    photo: "0C0A7566.jpg",
    more: ["0C0A7572.jpg", "0C0A7559.jpg"],
  },
  {
    code: "DSET233",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET233"),
    photo: "0C0A6701.jpg",
    more: ["0C0A6703.jpg", "0C0A6712.jpg"],
  },
  {
    code: "SRCH2688",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("SRCH2688"),
    photo: "0C0A6719.jpg",
    more: ["0C0A6762.jpg", "0C0A6765.jpg"],
  },
  {
    code: "DSET1828",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1828"),
    photo: "0C0A6906.jpg",
    more: ["0C0A6877.jpg", "0C0A6863.jpg"],
  },
  {
    code: "DSET1967",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1967"),
    photo: "0C0A6986.jpg",
    more: ["0C0A6946.jpg", "0C0A6934.jpg"],
  },
  {
    code: "DSET1985",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1985"),
    photo: "0C0A7044.jpg",
    more: ["0C0A7030.jpg", "0C0A7009.jpg"],
  },
];

export const seedProducts: Product[] = seedSheet.map(
  ({ code, name, category, metal, price, image, more }) => ({
    code,
    name,
    category,
    metal,
    ...(price != null && { price }),
    image,
    ...(more && { more: more.map((_, i) => img(`${code}-${i + 2}`)) }),
  }),
);

/** Every photo of a piece, main photo first — used by the card slider and quick view. */
export const gallery = (p: Product) => [p.image, ...(p.more ?? [])];

export const categories: Category[] = [
  {
    id: "rings",
    name: "Cocktail Rings",
    line: "Statement rings in 14K rose gold",
    cover: img("H-LR3445"),
  },
  {
    id: "rose-necklaces",
    name: "Rose Gold Necklaces",
    line: "Stone-set necklaces in blush rose gold",
    cover: img("H-NS355"),
  },
  {
    id: "gold-necklaces",
    name: "22K Gold Necklaces",
    line: "Heritage yellow gold, made for occasions",
    cover: img("SRCH2688"),
  },
];

export const heroImages = { main: img("HNS597"), inset: img("H-NS305") };

export const formatPrice = (p?: number) =>
  p == null
    ? "Price on Request"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(p);

/** Link to the catalogue on the Products page, optionally pre-filtered by collection. */
export const productsHref = (c?: CategoryId | "all") =>
  c && c !== "all" ? `/products?c=${c}#catalogue` : "/products#catalogue";

export type Collection = Category & { count: number; metal: string };

export const slugifyCategory = (label: string) =>
  label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const categoryName = (id: CategoryId) => {
  if (!id) return "No collection";
  return (
    categories.find((c) => c.id === id)?.name ??
    id.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase())
  );
};

/** Base collections plus any custom collections present in `products`. */
export const allCategories = (
  items: { category: string; image?: string; images?: string[] }[],
  base: Category[] = categories,
): Category[] => {
  const known = new Set(base.map((c) => c.id));
  const extra: Category[] = [];
  for (const item of items) {
    if (!item.category || known.has(item.category)) continue;
    known.add(item.category);
    extra.push({
      id: item.category,
      name: categoryName(item.category),
      line: "",
      cover: item.image ?? item.images?.[0] ?? "",
    });
  }
  return [...base, ...extra];
};

/** Collections with the count and metal of their pieces — used by menus and hero tiles. */
export const withCounts = (products: Product[], base: Category[] = categories): Collection[] =>
  allCategories(products, base).map((c) => {
    const featured = products.find((p) => p.category === c.id && p.menuFeatured);
    const first = products.find((p) => p.category === c.id);
    return {
      ...c,
      cover: featured?.image ?? (c.cover || first?.image || ""),
      count: products.filter((p) => p.category === c.id).length,
      metal: first?.metal ?? "",
    };
  });

/** Metals offered as suggestions in the CMS product form. */
export const metalSuggestions = [
  "14K Rose Gold",
  "18K Rose Gold",
  "18K White Gold",
  "22K Yellow Gold",
];
