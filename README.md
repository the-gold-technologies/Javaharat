# Jvaharat — Fine Jewellery Website

_By Govind Impex_ — Multi-page website for **Jvaharat**, showcasing 14K rose-gold cocktail rings & necklaces and 22K yellow-gold heritage necklaces, with code-based WhatsApp enquiry.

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

## Pages & Sections

Page-specific sections live in each route's own `components/` folder; shared UI and cross-page sections live in `src/components/`.

### Home (`/`, `src/app/page.tsx` & `src/app/components/`)

1. **Hero** (`src/app/components/Hero.tsx`) — Multi-slide campaign carousel with ambient blurred backdrops, CSS-masked right photography, and tone-matched legibility washes.
2. **Marquee** (`src/app/components/Marquee.tsx`) — Continuous scrolling brand ticker.
3. **Collections** (`src/app/components/Collections.tsx`) — Overview of _Cocktail Rings_, _Rose Gold Necklaces_, and _22K Gold Necklaces_.
4. **22K Gold Showcase** (`src/app/components/GoldShowcase.tsx`) — Horizontal pinned scroll gallery on desktop (`>=1024px`) and native horizontal swipe on mobile.
5. **Story** (`src/app/components/Story.tsx`) — Brand story section.
6. **Catalogue** (`src/components/Catalogue.tsx`) — Home preview (`perCategory={2}`, 6 pieces) with GSAP Flip category filters, `<dialog>` quick-view modal, and a link to `/products` for the full collection.
7. **Care, Visit & FAQ** (`src/app/components/Care.tsx`, `src/components/Visit.tsx`, `src/components/Faq.tsx`) — Jewellery care guidance, boutique address/hours/map link, and FAQs.

### About (`/about`, `src/app/about/page.tsx` & `src/app/about/components/AboutSections.tsx`)

- **AboutHero** — Full-width plum-blended hero banner (`HNS588`) matching the Home hero's ambient blur + mask technique.
- **Manifesto** — Brand etymology (_jawāhirāt_) and catalogue summary figures.
- **AboutQuote** — Full-bleed parallax quote band.
- **Promises** — Pinned polaroid board with 3D brass-gold push-pins, GSAP string reveal, and smooth hover untilt.
- **Lookbook** — Auto-sliding (`3.5s`) arched editorial carousel (_Worn, not staged_) with keyboard/swipe navigation.
- **AboutInvite** — Closing call-to-action.

### Products (`/products`, `src/app/products/page.tsx` & `src/app/products/components/`)

- **ProductsHero** (`ProductSections.tsx`) — Full-width plum-blended hero banner (`DSET1967`) with collection quick-filter pills.
- **UpClose** (`ProductSections.tsx`) — Interactive magnifier loupe (`2.6×` zoom) for inspecting stone and setting details (`DSET233`, `H-NS305`, `H-LR3445`).
- **Catalogue** (`src/components/Catalogue.tsx`) — Full 15-piece filterable grid with URL pre-filtering (`?c=<category>#catalogue`), `<dialog>` quick-view, and WhatsApp enquiry.
- **Pairings & Occasions** (`ProductSections.tsx`) — Styling pairings and occasion-based curation.

### Contact (`/contact`, `src/app/contact/page.tsx` & `src/app/contact/components/`)

- **ContactHero** (`ContactHero.tsx`) — Full-width plum-blended hero banner (`HNS597`) with direct WhatsApp, phone, and opening-hours info.
- **ContactPanel** (`ContactPanel.tsx`) — Borderless two-column layout with single-column boutique contact details (Location, WhatsApp, Email, Phone, Opening hours, Socials) and a compact enquiry form featuring an `Interested in` dropdown, product code live preview, and WhatsApp/email actions.
- **Visit & FAQ** (`src/components/Visit.tsx`, `src/components/Faq.tsx`).

## Project Structure

| What                                                                                             | Location                                                                                                                                              |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared shell, header, footer, icons & cross-page sections                                        | `src/components/` (`Header.tsx`, `Footer.tsx`, `PageShell.tsx`, `PageHero.tsx`, `Catalogue.tsx`, `Visit.tsx`, `Faq.tsx`, `Wordmark.tsx`, `icons.tsx`) |
| Brand & shop details (phone, WhatsApp, email, address, hours, socials)                           | `src/data/site.ts`                                                                                                                                    |
| Products, categories, hero images & INR price formatter                                          | `src/data/products.ts`                                                                                                                                |
| Product photos (named by product code, `1066×1600` 2:3 portrait)                                 | `public/products/`                                                                                                                                    |
| Hero campaign mood photos                                                                        | `public/hero/`                                                                                                                                        |
| Brand logos & app icons                                                                          | `public/logo.jpg`, `public/Javaharat Final Logo Files/`, `src/app/icon.png`, `src/app/apple-icon.png`                                                 |
| Theme tokens (`plum`, `ivory`, `sand`, `gold`, `rose`) & fonts (`Cormorant Garamond`, `Manrope`) | `src/app/globals.css`, `src/app/layout.tsx`                                                                                                           |
| GSAP & Lenis setup                                                                               | `src/lib/gsap.ts`, `src/lib/lenis.ts`                                                                                                                 |
| Smooth scroll & page-wide reveal/parallax effects                                                | `src/components/SmoothScroll.tsx`, `src/components/ScrollEffects.tsx`                                                                                 |

## Adding a Product

1. Place the photo in `public/products/<CODE>.jpg` (`1066×1600`, 2:3 portrait).
2. Add an entry to `products` in `src/data/products.ts` with `code`, `name`, `category` (`"rings" | "rose-necklaces" | "gold-necklaces"`), `metal`, `image`, and `photo`.
3. Optionally set `price` (formatted as INR); omit it to display **"Price on Request"**.

## Before Going Live

- Update the remaining placeholder contact details (`phone`, `whatsapp`, `email`, `address`, `mapsUrl`, `hours`, and `social.facebook` / `social.youtube`) in `src/data/site.ts` (`social.instagram` is set to `https://www.instagram.com/jvaharat/`).

## Motion & Accessibility

- Lenis smooth scrolling is synced to `gsap.ticker` (`src/components/SmoothScroll.tsx`) and automatically yields inside `<dialog>` modals.
- `[data-reveal]` elements fade up on scroll and `[data-parallax]` images drift subtly (`src/components/ScrollEffects.tsx`).
- All GSAP/Lenis motion respects `prefers-reduced-motion: reduce`, with a `<noscript>` fallback in `src/app/layout.tsx`.
