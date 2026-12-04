# Jvaharat — Fine Jewellery Website

_By Govind Impex_ — Multi-page website for **Jvaharat** (Karol Bagh, New Delhi), showcasing 14K rose-gold cocktail rings & necklaces and 22K yellow-gold heritage necklaces, with code-based WhatsApp enquiry.

Built with **Next.js 16** (App Router, Turbopack), **React 19**, **Tailwind CSS v4**, **GSAP** (`ScrollTrigger` + `Flip`), and **Lenis** smooth scrolling.

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm start
```

Other scripts:

- `npm run lint` — run ESLint
- `npm run format` — format files with Prettier (`prettier-plugin-tailwindcss`)

## Navigation & Pages

Main navigation (`src/data/site.ts`): **Home** (`/`) · **About Us** (`/about`) · **Products** (`/products`) · **Contact Us** (`/contact`).

Each route keeps its page-specific sections in its own `components/` folder (one component per file), while shared UI and cross-page sections live in `src/components/`.

### Home (`/`, `src/app/page.tsx`)

- `src/app/components/Hero.tsx` — Multi-slide campaign carousel with ambient blurred backdrops, CSS-masked right photography, and tone-matched legibility washes.
- `src/app/components/Marquee.tsx` — Continuous scrolling brand ticker.
- `src/app/components/Collections.tsx` — Overview of _Cocktail Rings_, _Rose Gold Necklaces_, and _22K Gold Necklaces_.
- `src/app/components/GoldShowcase.tsx` — Horizontal pinned scroll gallery on desktop (`>=1024px`) and native horizontal swipe on mobile.
- `src/app/components/Story.tsx` — Brand story section.
- `src/components/Catalogue.tsx` — Home preview (`perCategory={2}`, 6 pieces) with GSAP Flip filters, `<dialog>` quick-view modal, and a link to `/products`.
- `src/app/components/Care.tsx`, `src/components/Visit.tsx`, `src/components/Faq.tsx` — Jewellery care guide, boutique visit steps, and FAQs.

### About Us (`/about`, `src/app/about/page.tsx`)

Includes SEO metadata and `Organization` + `JewelryStore` JSON-LD structured data.

- `src/app/about/components/AboutHero.tsx` — Full-width plum-blended hero banner (`HNS588`).
- `src/app/about/components/Manifesto.tsx` — First-generation story, Karol Bagh studio intro, and animated key figures (`20` Years, `100%` IGI-certified, `03` Institutes, `01` Studio).
- `src/app/about/components/Journey.tsx` — Interactive scroll-driven milestone timeline (`2007` Dadri to `2023` Jvaharat launch) with sticky arch photography.
- `src/app/about/components/Founder.tsx` — Credentials of founder **Ankur Garg** (JPDC, IDI, GTL).
- `src/app/about/components/Promises.tsx` — Pinned polaroid board with 3D brass-gold push-pins, GSAP string reveal, and hover untilt.
- `src/app/about/components/AboutQuote.tsx` — Full-bleed parallax quote band.
- `src/app/about/components/Lookbook.tsx` — Auto-sliding (`3.5s`) arched editorial lookbook carousel (_Worn, not staged_).
- `src/app/about/components/AboutInvite.tsx` — Closing studio consultation call-to-action.
- `src/app/about/components/shared.ts` — Shared image path and brand-name helpers.

### Products (`/products`, `src/app/products/page.tsx`)

- `src/app/products/components/ProductsHero.tsx` — Full-width plum-blended hero banner (`DSET1967`) with collection quick-filter pills.
- `src/app/products/components/UpClose.tsx` — Interactive magnifier loupe (`2.6×` zoom) for inspecting stone and setting details (`DSET233`, `H-NS305`, `H-LR3445`).
- `src/components/Catalogue.tsx` — Full 15-piece filterable grid with URL pre-filtering (`?c=<category>#catalogue`), `<dialog>` quick-view modal, and WhatsApp enquiry.
- `src/app/products/components/Pairings.tsx` — Curated necklace + ring pairings.
- `src/app/products/components/Occasions.tsx` — Expandable occasion-based curation panels.
- `src/app/products/components/CollectionArches.tsx` & `src/app/products/components/shared.ts` — Collection arch tiles and product-code lookup/message helpers.

### Contact Us (`/contact`, `src/app/contact/page.tsx`)

- `src/app/contact/components/ContactHero.tsx` — Full-width plum-blended hero banner (`HNS597`) with WhatsApp, call, and opening-hours info.
- `src/app/contact/components/ContactPanel.tsx` — Borderless two-column layout with boutique contact details (Location, WhatsApp, Email, Phone, Opening hours, Socials) and a compact enquiry form with an `Interested in` dropdown, product code live preview, and WhatsApp/email actions.
- `src/app/contact/components/ContactMap.tsx` — Embedded Google Maps studio location (`210 City Center, DB Gupta Road, Karol Bagh, New Delhi`) with directions link.
- `src/components/Visit.tsx` & `src/components/Faq.tsx`.

## Shared Files & Assets

| What                                                                                             | Location                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared shell, header, footer, icons & cross-page sections                                        | `src/components/` (`Header.tsx`, `Footer.tsx`, `PageShell.tsx`, `PageHero.tsx`, `Catalogue.tsx`, `Visit.tsx`, `Faq.tsx`, `Wordmark.tsx`, `icons.tsx`, `SmoothScroll.tsx`, `ScrollEffects.tsx`) |
| Brand & shop details (name, founder, address, hours, contacts, socials)                          | `src/data/site.ts`                                                                                                                                                                             |
| Products, categories, hero images & INR price formatter                                          | `src/data/products.ts`                                                                                                                                                                         |
| Product photos (named by product code, `1066×1600` 2:3 portrait)                                 | `public/products/`                                                                                                                                                                             |
| Hero campaign mood photos                                                                        | `public/hero/`                                                                                                                                                                                 |
| Brand logos & app icons                                                                          | `public/logo.jpg`, `public/Javaharat Final Logo Files/`, `src/app/icon.png`, `src/app/apple-icon.png`                                                                                          |
| Theme tokens (`plum`, `ivory`, `sand`, `gold`, `rose`) & fonts (`Cormorant Garamond`, `Manrope`) | `src/app/globals.css`, `src/app/layout.tsx`                                                                                                                                                    |
| GSAP & Lenis setup                                                                               | `src/lib/gsap.ts`, `src/lib/lenis.ts`                                                                                                                                                          |

## Adding a Product

1. Place the photo in `public/products/<CODE>.jpg` (`1066×1600`, 2:3 portrait).
2. Add an entry to `products` in `src/data/products.ts` with `code`, `name`, `category` (`"rings" | "rose-necklaces" | "gold-necklaces"`), `metal`, `image`, and `photo`.
3. Optionally set `price` (formatted as INR); omit it to display **"Price on Request"**.

## Before Going Live

- Update the remaining placeholder contact details (`phone`, `whatsapp`, `email`, `mapsUrl`, `social.facebook`, `social.youtube`, and PIN code in `address`) in `src/data/site.ts` (`social.instagram` is set to `https://www.instagram.com/jvaharat/`).

## Motion & Accessibility

- Lenis smooth scrolling is synced to `gsap.ticker` (`src/components/SmoothScroll.tsx`) and automatically yields inside `<dialog>` modals.
- `[data-reveal]` elements fade up on scroll and `[data-parallax]` images drift subtly (`src/components/ScrollEffects.tsx`).
- All GSAP/Lenis motion respects `prefers-reduced-motion: reduce`, with a `<noscript>` fallback in `src/app/layout.tsx`.
