/**
 * Shop & Brand Details.
 *
 * Brand name comes from the client's logo (public/logo.jpg).
 * TODO(client): The rest of the "Shop Details" tab was left empty.
 * Every other value below is a PLACEHOLDER — replace with the client's real details
 * before going live. Fields marked (required) were required on the sheet.
 */
export const site = {
  name: "Jvaharat", // (required) Shop / Brand Name
  byline: "By Govind Impex",
  tagline: "Fine Jewellery",
  established: "2007", // first store (Govind Gems and Jewellers, Dadri)
  founder: "Ankur Garg",
  phone: "+91 00000 00000", // (required)
  whatsapp: "910000000000", // (required) digits only, with country code
  email: "hello@example.com",
  address: "210 City Center, DB Gupta Road, Karol Bagh, New Delhi", // (required) TODO(client): PIN code
  mapsUrl: "https://maps.google.com", // (required) Google Maps link
  /**
   * Exact store pin for the contact-page map. TODO(client): confirm from Google Maps
   * (right-click the store → copy the "lat, lng" numbers). While null, the map pins the address.
   */
  geo: null as { lat: number; lng: number } | null,
  hours: "Mon – Sat · 11:00 am – 8:00 pm · Sunday closed", // (required)
  social: {
    instagram: "https://www.instagram.com/jvaharat/",
    facebook: "#",
    youtube: "#",
  },
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const enquiryText = (code?: string, name?: string) =>
  code
    ? `Hello ${site.name}, I'd like to know more about ${name} (${code}). Could you share the price and availability?`
    : `Hello ${site.name}, I'd like to know more about your collection.`;

/** Main navigation (header). */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Footer "Explore" links — the header's plus FAQ. */
export const footerNav = [...nav, { href: "/#faq", label: "FAQ" }] as const;
