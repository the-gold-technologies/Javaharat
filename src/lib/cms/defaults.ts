import { site } from "@/data/site";
import { emptySeo, type PageKey, type PageSeo } from "./types";

const brand = `${site.name} ${site.byline.replace(/^By/, "by")}`;
const suffix = `${site.name} ${site.tagline}`;

/** Organization + JewelryStore structured data (About page). */
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "JewelryStore"],
  name: brand,
  founder: { "@type": "Person", name: site.founder },
  parentOrganization: { "@type": "Organization", name: "Govind Impex" },
  foundingDate: site.established,
  address: {
    "@type": "PostalAddress",
    streetAddress: "210, 219, 2nd Floor, City Center, DB Gupta Road",
    addressLocality: "Karol Bagh, New Delhi",
    addressRegion: "Delhi",
    postalCode: "110005",
    addressCountry: "IN",
  },
  telephone: site.phone,
  email: site.email,
  sameAs: [site.social.instagram],
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: brand,
  url: siteUrl,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "210, 219, 2nd Floor, City Center, DB Gupta Road",
    addressLocality: "Karol Bagh, New Delhi",
    addressRegion: "Delhi",
    postalCode: "110005",
    addressCountry: "IN",
  },
  sameAs: [site.social.instagram],
};

const productsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Products | ${suffix}`,
  url: `${siteUrl}/products`,
  description:
    "Browse 14K rose-gold cocktail rings, rose-gold necklaces, and 22K yellow-gold heritage necklaces from Jvaharat by Govind Impex.",
  isPartOf: { "@type": "WebSite", name: brand, url: siteUrl },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact us | ${suffix}`,
  url: `${siteUrl}/contact`,
  description:
    "Visit our Karol Bagh studio, call us, or send an enquiry for IGI-certified fine diamond and gold jewellery.",
  mainEntity: {
    "@type": "JewelryStore",
    name: brand,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "210, 219, 2nd Floor, City Center, DB Gupta Road",
      addressLocality: "Karol Bagh, New Delhi",
      addressRegion: "Delhi",
      postalCode: "110005",
      addressCountry: "IN",
    },
  },
};

const blank = emptySeo;

/** The SEO each page shipped with — seeds the database (prisma/seed.ts) and fills gaps. */
export const defaultSeo: Record<PageKey, PageSeo> = {
  home: {
    ...blank,
    title: `${site.name} — ${site.tagline} | Rose Gold & 22K Gold Jewellery`,
    description:
      "Cocktail rings and necklaces in 14K rose gold, and heritage necklaces in 22K yellow gold. Enquire on WhatsApp for price and availability.",
    keywords: [
      "Jvaharat",
      "fine jewellery Delhi",
      "14K rose gold cocktail rings",
      "rose gold diamond necklaces",
      "22K yellow gold necklaces",
    ],
    canonical: "/",
    schema: JSON.stringify(homeSchema, null, 2),
  },
  products: {
    ...blank,
    title: `Products | ${suffix}`,
    description:
      "Browse every piece by code — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold necklaces. Prices on request via WhatsApp.",
    keywords: [
      "Jvaharat products",
      "cocktail rings",
      "rose gold necklaces",
      "22K gold necklaces",
      "IGI certified jewellery",
    ],
    canonical: "/products",
    schema: JSON.stringify(productsSchema, null, 2),
  },
  about: {
    ...blank,
    title: `About ${brand} | IGI-Certified Diamond Jewellery in Karol Bagh, Delhi`,
    description: `Built from the ground up by first-generation jeweller & gemologist ${site.founder}. Discover the 20-year journey of ${brand} — IGI-certified fine diamond jewellery in Karol Bagh, Delhi.`,
    keywords: [
      brand,
      `${site.founder} diamond jeweller`,
      "IGI certified diamond jewellery Delhi",
      "diamond jewellery manufacturer Karol Bagh",
      "first generation jeweller India",
    ],
    canonical: "/about",
    schema: JSON.stringify(aboutSchema, null, 2),
  },
  contact: {
    ...blank,
    title: `Contact us | ${suffix}`,
    description: `Visit ${site.name}, call us, or send a product code on WhatsApp for price and availability.`,
    keywords: [
      "contact Jvaharat",
      "Karol Bagh jewellery studio",
      "book studio consultation Delhi",
      "Govind Impex",
    ],
    canonical: "/contact",
    schema: JSON.stringify(contactSchema, null, 2),
  },
};
