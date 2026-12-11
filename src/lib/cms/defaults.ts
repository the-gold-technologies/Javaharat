import { site } from "@/data/site";
import type { PageKey, PageSeo } from "./types";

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
    streetAddress: "210 City Center, DB Gupta Road",
    addressLocality: "Karol Bagh, New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  telephone: site.phone,
  sameAs: [site.social.instagram],
};

const blank = { canonical: "", ogImage: "", noIndex: false, schema: "", keywords: [] };

/** The SEO each page shipped with — seeds the database (prisma/seed.ts) and fills gaps. */
export const defaultSeo: Record<PageKey, PageSeo> = {
  home: {
    ...blank,
    title: `${site.name} — ${site.tagline} | Rose Gold & 22K Gold Jewellery`,
    description:
      "Cocktail rings and necklaces in 14K rose gold, and heritage necklaces in 22K yellow gold. Enquire on WhatsApp for price and availability.",
  },
  products: {
    ...blank,
    title: `Products | ${suffix}`,
    description:
      "Browse every piece by code — 14K rose-gold cocktail rings and necklaces, and 22K yellow-gold necklaces. Prices on request via WhatsApp.",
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
    schema: JSON.stringify(aboutSchema, null, 2),
  },
  contact: {
    ...blank,
    title: `Contact us | ${suffix}`,
    description: `Visit ${site.name}, call us, or send a product code on WhatsApp for price and availability.`,
  },
};
