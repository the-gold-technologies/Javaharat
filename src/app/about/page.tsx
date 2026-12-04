import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import AboutHero from "./components/AboutHero";
import Manifesto from "./components/Manifesto";
import Journey from "./components/Journey";
import Founder from "./components/Founder";
import AboutQuote from "./components/AboutQuote";
import Promises from "./components/Promises";
import Lookbook from "./components/Lookbook";
import AboutInvite from "./components/AboutInvite";
import { site } from "@/data/site";

const brand = `${site.name} ${site.byline.replace(/^By/, "by")}`;

export const metadata: Metadata = {
  title: {
    absolute: `About ${brand} | IGI-Certified Diamond Jewellery in Karol Bagh, Delhi`,
  },
  description: `Built from the ground up by first-generation jeweller & gemologist ${site.founder}. Discover the 20-year journey of ${brand} — IGI-certified fine diamond jewellery in Karol Bagh, Delhi.`,
  keywords: [
    brand,
    `${site.founder} diamond jeweller`,
    "IGI certified diamond jewellery Delhi",
    "diamond jewellery manufacturer Karol Bagh",
    "first generation jeweller India",
  ],
};

/** Organization + JewelryStore structured data. */
const jsonLd = {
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

/** No sections shared with the Home page. */
export default function AboutPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <AboutHero />
      <Manifesto />
      <Journey />
      <Founder />
      <AboutQuote />
      <Promises />
      <Lookbook />
      <AboutInvite />
    </PageShell>
  );
}
