export type CategoryId = "rings" | "rose-necklaces" | "gold-necklaces";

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
  /** Path inside /public. */
  image: string;
  /** Original photo file name from the client's Drive folder. */
  photo: string;
};

export type Category = {
  id: CategoryId;
  name: string;
  line: string;
  cover: string;
};

/**
 * Source: "Jewellery Website — Data Collection Sheet" › Products tab.
 * Names are title-cased from the sheet ("COCTAIL" typo corrected).
 * The sheet lists one "Necklace" category; it is split here by metal so the
 * 14K rose-gold pieces and 22K yellow-gold pieces read as collections.
 * Photos are renamed to the product code (per the sheet's photo guideline).
 */
export const products: Product[] = [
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
  },
  {
    code: "H-NS344",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("H-NS344"),
    photo: "0C0A7082.jpg",
  },
  {
    code: "HNS550",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS550"),
    photo: "0C0A7279.jpg",
  },
  {
    code: "HNS588",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS588"),
    photo: "0C0A7412.jpg",
  },
  {
    code: "H-NS355",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("H-NS355"),
    photo: "0C0A7426.jpg",
  },
  {
    code: "ONS52",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("ONS52"),
    photo: "0C0A7533.jpg",
  },
  {
    code: "HNS597",
    name: "Rose Gold Necklace",
    category: "rose-necklaces",
    metal: "14K Rose Gold",
    image: img("HNS597"),
    photo: "0C0A7566.jpg",
  },
  {
    code: "DSET233",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET233"),
    photo: "0C0A6701.jpg",
  },
  {
    code: "SRCH2688",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("SRCH2688"),
    photo: "0C0A6719.jpg",
  },
  {
    code: "DSET1828",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1828"),
    photo: "0C0A6906.jpg",
  },
  {
    code: "DSET1967",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1967"),
    photo: "0C0A6986.jpg",
  },
  {
    code: "DSET1985",
    name: "Gold Necklace",
    category: "gold-necklaces",
    metal: "22K Yellow Gold",
    image: img("DSET1985"),
    photo: "0C0A7044.jpg",
  },
];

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

/** Pieces with the count and metal of each collection — used by menus and hero tiles. */
export const collectionsWithCounts = categories.map((c) => ({
  ...c,
  count: products.filter((p) => p.category === c.id).length,
  metal: products.find((p) => p.category === c.id)?.metal ?? "",
}));
