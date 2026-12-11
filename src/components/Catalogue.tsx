"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, Flip, ScrollTrigger } from "@/lib/gsap";
import {
  categoryName,
  formatPrice,
  productsHref,
  gallery,
  type CategoryId,
  type Product,
} from "@/data/products";
import { CardPhotos, QuickViewGallery } from "./ProductPhotos";
import { useCatalog } from "./CatalogProvider";
import { whatsappLink, enquiryText } from "@/data/site";
import { getLenis } from "@/lib/lenis";
import { ArrowIcon, CloseIcon, WhatsAppIcon } from "./icons";

type Filter = "all" | CategoryId;

const noSubscribe = () => () => {};
const readUrlFilter = (): Filter | null => {
  const c = new URLSearchParams(window.location.search).get("c");
  return c || null;
};

export default function Catalogue({ perCategory }: { perCategory?: number }) {
  const { products, collections } = useCatalog();
  const activeCollections = collections.filter((c) => c.count > 0);
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...activeCollections.map((c) => ({ id: c.id as Filter, label: c.name })),
  ];
  const items =
    perCategory != null
      ? activeCollections.flatMap((c) =>
          products.filter((p) => p.category === c.id).slice(0, perCategory),
        )
      : products;

  // Links from other pages arrive as /products?c=<collection>#catalogue — read once from the
  // URL (null on the server, so the prerendered page shows everything), then the visitor's choice wins.
  const fromUrl = useSyncExternalStore(noSubscribe, readUrlFilter, () => null);
  const validUrl = fromUrl && filters.some((f) => f.id === fromUrl) ? fromUrl : null;
  const [chosen, setFilter] = useState<Filter | null>(null);
  const filter: Filter = chosen ?? validUrl ?? "all";
  const [active, setActive] = useState<Product | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const prevHeight = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const choose = (f: Filter) => {
    if (f === filter) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (grid.current && !reduce) {
      flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"));
      prevHeight.current = grid.current.offsetHeight;
    }
    setFilter(f);
  };

  // Animate between filter layouts
  useLayoutEffect(() => {
    const state = flipState.current;
    const el = grid.current;
    if (!state || !el) return;
    flipState.current = null;

    // `absolute: true` takes the cards out of flow while they move, which would collapse
    // the grid and pull the next section up underneath them. Hold the grid at its old
    // height and tween it to the new one alongside the cards.
    gsap.killTweensOf(el);
    el.style.height = ""; // measure the natural height, even if a previous tween was cut short
    const to = el.offsetHeight;
    gsap.fromTo(
      el,
      { height: prevHeight.current },
      { height: to, duration: 0.7, ease: "power3.inOut" },
    );

    Flip.from(state, {
      duration: 0.7,
      ease: "power3.inOut",
      absolute: true,
      nested: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 },
        ),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35, ease: "power2.in" }),
      // Release the height only once Flip has put the cards back in flow; releasing it
      // earlier leaves a frame where the grid is empty and the next section jumps up.
      onComplete: () => {
        gsap.set(el, { clearProps: "height" });
        ScrollTrigger.refresh();
      },
    });
  }, [filter]);

  // Collection links on the same page carry data-filter
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-filter]");
      if (a?.dataset.filter) choose(a.dataset.filter as Filter);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  // Product dialog
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) {
      d.showModal();
      getLenis()?.stop();
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          d,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" },
        );
      }
    } else if (!active && d.open) d.close();
    if (!active) getLenis()?.start();
  }, [active]);

  return (
    <section id="catalogue" className="bg-sand/60 scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div data-reveal>
            <p className="eyebrow">The Catalogue</p>
            <h2 className="font-display mt-4 text-5xl leading-none font-light md:text-7xl">
              Every piece, <em className="text-gold">by code</em>
            </h2>
            <p className="text-ink/65 mt-5 max-w-md">
              Note the code of a piece you love and send it to us on WhatsApp — we&apos;ll reply
              with price, weight and availability.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter by collection"
            data-reveal
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const count =
                f.id === "all" ? items.length : items.filter((p) => p.category === f.id).length;
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(f.id)}
                  className={`group cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                    on
                      ? "border-plum bg-plum text-ivory"
                      : "border-plum/20 hover:border-plum hover:bg-plum hover:text-ivory"
                  }`}
                >
                  {f.label}{" "}
                  <span className={on ? "text-gold-soft" : "text-stone group-hover:text-gold-soft"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ul
          ref={grid}
          className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-14 lg:grid-cols-4"
        >
          {items.map((p, i) => {
            const visible = filter === "all" || p.category === filter;
            return (
              <li key={p.code} data-card data-flip-id={p.code} className={visible ? "" : "hidden"}>
                <button
                  type="button"
                  onClick={() => setActive(p)}
                  className="group block w-full text-left"
                  aria-label={`View ${p.name}, code ${p.code}`}
                >
                  <div className="bg-sand relative aspect-[3/4] overflow-hidden">
                    <CardPhotos
                      images={gallery(p)}
                      stagger={i}
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    />
                    <span className="bg-ivory/90 absolute top-3 left-3 px-2 py-1 text-[0.62rem] tracking-[0.2em] uppercase backdrop-blur-sm">
                      {p.code}
                    </span>
                    <span className="bg-plum/85 text-ivory ease-lux absolute inset-x-3 bottom-3 translate-y-3 cursor-pointer py-2.5 text-center text-xs tracking-[0.2em] uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      Quick view
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl leading-tight md:text-2xl">{p.name}</h3>
                  <p className="text-stone mt-1 text-xs md:text-sm">{p.metal}</p>
                  <p className="text-gold mt-2 text-xs tracking-[0.15em] uppercase">
                    {formatPrice(p.price)}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>

        {perCategory != null && items.length < products.length && (
          <div data-reveal className="mt-14 flex justify-center">
            <Link
              href={filter === "all" ? "/products" : productsHref(filter)}
              className="group bg-plum text-ivory hover:bg-gold inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              {filter === "all"
                ? `View all ${products.length} pieces`
                : `View all ${products.filter((p) => p.category === filter).length} ${categoryName(filter)}`}
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      <dialog
        ref={dialog}
        data-lenis-prevent
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
        aria-label={active ? `${active.name} ${active.code}` : "Product"}
        className="bg-ivory text-ink m-auto max-h-[92dvh] w-[min(64rem,94vw)] max-w-none overflow-auto p-0"
      >
        {active && (
          <QuickViewGallery
            key={active.code}
            images={gallery(active)}
            alt={`${active.name} ${active.code} in ${active.metal}`}
          >
            {({ photo, thumbs }) => (
              <div className="grid md:grid-cols-2">
                <div className="bg-sand relative aspect-[3/4] md:aspect-auto md:min-h-[36rem]">
                  {photo}
                </div>
                <div className="relative flex flex-col p-8 md:p-12">
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Close"
                    className="hover:bg-sand absolute top-4 right-4 grid size-10 place-items-center rounded-full transition-colors"
                  >
                    <CloseIcon className="size-5" />
                  </button>
                  <p className="eyebrow">{categoryName(active.category)}</p>
                  <h3 className="font-display mt-4 text-4xl leading-tight font-light md:text-5xl">
                    {active.name}
                  </h3>
                  <dl className="divide-ink/10 border-ink/10 mt-8 divide-y border-y text-sm">
                    {[
                      ["Product code", active.code],
                      ["Metal & purity", active.metal],
                      ["Price", formatPrice(active.price)],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-3.5">
                        <dt className="text-stone">{k}</dt>
                        <dd className="font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {thumbs && (
                    <div className="mt-6">
                      <p className="text-stone mb-3 text-xs tracking-[0.2em] uppercase">
                        More views
                      </p>
                      {thumbs}
                    </div>
                  )}
                  <p className="text-ink/65 mt-6 text-sm leading-relaxed md:mb-8">
                    Send us this code on WhatsApp for the current price, gross weight and
                    availability, or to arrange a viewing.
                  </p>
                  <a
                    href={whatsappLink(enquiryText(active.code, active.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-plum text-ivory hover:bg-gold mt-auto inline-flex items-center justify-center gap-3 px-6 py-4 text-sm tracking-wide transition-colors max-md:mt-8"
                  >
                    <WhatsAppIcon className="size-4" />
                    Enquire about {active.code}
                  </a>
                </div>
              </div>
            )}
          </QuickViewGallery>
        )}
      </dialog>
    </section>
  );
}
