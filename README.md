# Jvaharat — Fine Jewellery Landing Page

_By Govind Impex_ — Landing page for **Jvaharat**, showcasing 14K rose gold cocktail rings & necklaces and 22K yellow gold heritage necklaces, with direct WhatsApp enquiry.

Built with **Next.js 16** (App Router, Turbopack), **React 19**, **Tailwind CSS v4**, **GSAP** (`ScrollTrigger` + `Flip`), and **Lenis** smooth scrolling.

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm start
```

Other scripts:

- `npm run lint` — run ESLint
- `npm run format` — format files with Prettier

## Page Sections

1. **Header & Hero** (`src/components/Header.tsx`, `src/components/Hero.tsx`) — Multi-slide campaign hero with masked line reveals and tone-matched overlays.
2. **Marquee** (`src/components/Marquee.tsx`) — Continuous scrolling brand ticker.
3. **Collections** (`src/components/Collections.tsx`) — Overview of the three collections: _Cocktail Rings_, _Rose Gold Necklaces_, and _22K Gold Necklaces_.
4. **22K Gold Showcase** (`src/components/GoldShowcase.tsx`) — Horizontal pinned scroll gallery on desktop (`>=1024px`) and native horizontal swipe on mobile.
5. **Story** (`src/components/Story.tsx`) — Brand story section.
6. **Catalogue** (`src/components/Catalogue.tsx`) — Filterable product grid animated with GSAP Flip, `<dialog>` quick-view modal, and pre-filled WhatsApp enquiry links.
7. **Care, Visit & FAQ** (`src/components/Care.tsx`, `src/components/Visit.tsx`, `src/components/Faq.tsx`) — Jewellery care guidance, boutique address/hours/map link, and FAQs.
8. **Footer** (`src/components/Footer.tsx`) — Navigation and social links.

## Project Structure

| What                                                                                              | Location                                                                                              |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Brand & shop details (phone, WhatsApp, address, hours, socials — **placeholders**)                | `src/data/site.ts`                                                                                    |
| Products, categories, hero images & INR price formatter                                           | `src/data/products.ts`                                                                                |
| Product photos (named by product code, `1066×1600` 2:3 portrait)                                  | `public/products/`                                                                                    |
| Hero campaign mood photos                                                                         | `public/hero/`                                                                                        |
| Brand logos & app icons                                                                           | `public/logo.jpg`, `public/Javaharat Final Logo Files/`, `src/app/icon.png`, `src/app/apple-icon.png` |
| Theme tokens, palette (`plum`, `ivory`, `gold`, `rose`) & fonts (`Cormorant Garamond`, `Manrope`) | `src/app/globals.css`, `src/app/layout.tsx`                                                           |
| GSAP & Lenis setup                                                                                | `src/lib/gsap.ts`, `src/lib/lenis.ts`                                                                 |
| Smooth scroll & page-wide reveal/parallax effects                                                 | `src/components/SmoothScroll.tsx`, `src/components/ScrollEffects.tsx`                                 |

## Adding a Product

1. Place the photo in `public/products/<CODE>.jpg` (`1066×1600`, 2:3 portrait).
2. Add an entry to `products` in `src/data/products.ts` with `code`, `name`, `category` (`"rings" | "rose-necklaces" | "gold-necklaces"`), `metal`, `image`, and `photo`.
3. Optionally set `price` (formatted as INR); omit it to display **"Price on Request"**.

## Before Going Live

- Update the placeholder contact details (`phone`, `whatsapp`, `email`, `address`, `mapsUrl`, `hours`, `social`) in `src/data/site.ts`.

## Motion & Accessibility

- Lenis smooth scrolling is synced to `gsap.ticker` (`src/components/SmoothScroll.tsx`) and automatically yields inside `<dialog>` modals.
- `[data-reveal]` elements fade up on scroll and `[data-parallax]` images drift subtly (`src/components/ScrollEffects.tsx`).
- All GSAP/Lenis motion respects `prefers-reduced-motion: reduce`, with a `<noscript>` fallback in `src/app/layout.tsx`.
