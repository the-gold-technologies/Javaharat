/** Pages whose SEO is edited in the CMS. */
export const pageKeys = ["home", "products", "about", "contact"] as const;
export type PageKey = (typeof pageKeys)[number];

export const pageInfo: Record<PageKey, { label: string; path: string }> = {
  home: { label: "Home", path: "/" },
  products: { label: "Products", path: "/products" },
  about: { label: "About Us", path: "/about" },
  contact: { label: "Contact Us", path: "/contact" },
};

export const isPageKey = (k: string): k is PageKey => (pageKeys as readonly string[]).includes(k);

export const heroTags = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
export type HeroTag = (typeof heroTags)[number];

export type PageSeo = {
  /** Shown as-is in the browser tab and search results (no site-name suffix is added). */
  title: string;
  description: string;
  keywords: string[];
  /** Full URL or a path such as "/products". Empty = none. */
  canonical: string;
  /** Social share image (Open Graph). Empty = none. */
  ogImage: string;
  noIndex: boolean;
  /** JSON-LD structured data as JSON text, kept as typed. Empty = none. */
  schema: string;
  /** Semantic HTML tag used for the page hero headline. */
  heroTag: HeroTag;
  /** Tracking & Analytics (used on Home / site-wide). */
  gaId: string;
  gtmId: string;
  searchConsoleId: string;
  /** Custom code injection (multiple script/meta/link tags separated by newlines). */
  headScripts: string;
  bodyScripts: string;
};

/** Empty SEO values when a page has not been saved in the database yet. */
export const emptySeo: PageSeo = {
  title: "",
  description: "",
  keywords: [],
  canonical: "",
  ogImage: "",
  noIndex: false,
  schema: "",
  heroTag: "h1",
  gaId: "",
  gtmId: "",
  searchConsoleId: "",
  headScripts: "",
  bodyScripts: "",
};
