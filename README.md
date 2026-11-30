# Jewellery website — landing page

Next.js 16 (App Router) · Tailwind CSS v4 · GSAP (ScrollTrigger + Flip)

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

| What                                                                   | File                                        |
| ---------------------------------------------------------------------- | ------------------------------------------- |
| Products, collections, hero images                                     | `src/data/products.ts`                      |
| Shop name, phone, WhatsApp, address, hours, socials (**placeholders**) | `src/data/site.ts`                          |
| Product photos (renamed to product code, resized to 1066×1600)         | `public/products/`                          |
| Theme colours & fonts                                                  | `src/app/globals.css`, `src/app/layout.tsx` |
| GSAP setup                                                             | `src/lib/gsap.ts`                           |

## Adding a product

1. Put the photo in `public/products/<CODE>.jpg` (2:3 portrait, ~1600px tall).
2. Add a row to `products` in `src/data/products.ts`. Add `price` to show a price; leave it out for "Price on Request".

## Animations

- Hero: masked line reveal, clip-path image reveal, scroll parallax.
- `[data-reveal]` elements fade up on scroll; `[data-parallax="0.2"]` images drift (`src/components/ScrollEffects.tsx`).
- 22K section pins and scrolls horizontally on ≥1024px; native swipe on mobile.
- Catalogue filters animate with GSAP Flip; product quick view uses `<dialog>`.
- All motion is disabled for users with `prefers-reduced-motion`.
