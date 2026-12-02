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
  established: "", // e.g. "1987" — hidden when empty
  phone: "+91 00000 00000", // (required)
  whatsapp: "910000000000", // (required) digits only, with country code
  email: "hello@example.com",
  address: "Shop address, Street, City — PIN", // (required)
  mapsUrl: "https://maps.google.com", // (required) Google Maps link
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

/** Main navigation (header). Home is reached via the logo. */
export const nav = [
  { href: "/about", label: "About us" },
  { href: "/#gold", label: "22K Gold" }, // section of the Home page
  { href: "/products", label: "Products" },
  { href: "/#guide", label: "Gold Guide" }, // section of the Home page
  { href: "/contact", label: "Contact us" },
] as const;

/** Footer "Explore" links — the header's plus Home and FAQ. */
export const footerNav = [
  { href: "/", label: "Home" },
  ...nav,
  { href: "/#faq", label: "FAQ" },
] as const;
