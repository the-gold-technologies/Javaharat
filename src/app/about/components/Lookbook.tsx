"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PHOTO, productsHref } from "@/data/products";
import { useCatalog } from "@/components/CatalogProvider";
import { ArrowIcon } from "@/components/icons";

/** Editorial look names (styling titles, not product names). */
const looks: { code: string; look: string; focus?: string }[] = [
  { code: "HNS597", look: "Blush & green" },
  { code: "H-LR2364", look: "A ring on red", focus: "object-[50%_40%]" },
  { code: "SRCH2688", look: "Festive gold" },
  { code: "ONS52", look: "After dark" },
  { code: "DSET1985", look: "Bridal green" },
  { code: "H-NS344", look: "Layered blush" },
  { code: "H-NS355", look: "Ruby & rose" },
  { code: "DSET1828", look: "Heritage gold" },
];

export default function Lookbook() {
  const { byCode } = useCatalog();
  const pieces = looks.map((l) => ({ ...l, p: byCode(l.code) })).filter((l) => l.p != null);
  const n = pieces.length;
  const [active, setActive] = useState(0);
  const go = (i: number) => setActive((i + n) % n);
  const startX = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false); // pointer over the photos
  const [inView, setInView] = useState(false);
  const current = pieces[active];

  // only autoplay while the section is on screen
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // auto-slide every 3.5s while on screen; restarts its countdown after every change
  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), 3500);
    return () => window.clearTimeout(t);
  }, [active, paused, inView, n]);

  /** Shortest signed distance from the active slide, so the row wraps around. */
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const arrow =
    "border-ivory/30 hover:border-gold-soft hover:bg-gold-soft hover:text-ink grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-300";

  return (
    <section
      ref={section}
      id="lookbook"
      aria-roledescription="carousel"
      aria-label="Lookbook"
      className="bg-plum text-ivory relative scroll-mt-0 overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[56rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.14),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        {/* Heading + arrows */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p
              data-reveal
              className="text-gold-soft text-[0.72rem] font-medium tracking-[0.32em] uppercase"
            >
              The lookbook
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
            >
              Worn, <em className="text-gold-soft">not staged</em>
            </h2>
          </div>
          <div data-reveal className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous look"
              onClick={() => go(active - 1)}
              className={arrow}
            >
              <ArrowIcon className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next look"
              onClick={() => go(active + 1)}
              className={arrow}
            >
              <ArrowIcon className="size-4" />
            </button>
          </div>
        </div>

        {/* Arches */}
        <div
          data-reveal
          tabIndex={0}
          aria-label="Use the arrow keys to browse looks"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current == null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            startX.current = null;
          }}
          className="relative mt-14 h-[calc(min(70vw,26rem)*4/3+1.5rem)] touch-pan-y outline-none select-none sm:h-[30rem] md:mt-16 lg:h-[36.5rem]"
        >
          {pieces.map((l, i) => {
            const d = offsetOf(i);
            const on = d === 0;
            const far = Math.abs(d);
            const visible = far <= 2;
            const photo = (
              <>
                <Image
                  src={l.p.image}
                  alt={on ? `${l.p.name} ${l.p.code}, ${l.p.metal}` : ""}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  draggable={false}
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 21rem, 70vw"
                  className={`ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ${on ? "group-hover:scale-105" : ""} ${l.focus ?? ""}`}
                />
                <span
                  aria-hidden="true"
                  className={`bg-plum ease-lux absolute inset-0 transition-opacity duration-[900ms] ${
                    on ? "opacity-0" : far === 1 ? "opacity-30" : "opacity-55"
                  }`}
                />
              </>
            );
            return (
              <div
                key={l.code}
                aria-hidden={!on}
                className="ease-lux absolute top-3 left-1/2 w-[70vw] max-w-[26rem] transition-[transform,opacity] duration-[900ms] will-change-transform sm:w-[21rem] lg:w-[26rem]"
                style={{
                  transform: `translate3d(calc(-50% + ${Math.sign(d) * (far === 0 ? 0 : far === 1 ? 70 : 124)}%), 0, 0) scale(${on ? 1 : far === 1 ? 0.84 : 0.68})`,
                  transformOrigin: "50% 100%",
                  opacity: visible ? 1 : 0,
                  zIndex: 10 - far,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className={`border-gold-soft/55 ease-lux absolute -inset-x-2.5 -top-2.5 -bottom-2.5 rounded-t-full border transition-opacity duration-700 ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {on ? (
                    <Link
                      href={productsHref(l.p.category)}
                      draggable={false}
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}
                      className="group bg-plum-soft ring-ivory/10 relative block aspect-[3/4] overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.65)] ring-1"
                    >
                      {photo}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => go(i)}
                      aria-label={`Show ${l.look}`}
                      className="bg-plum-soft ring-ivory/10 relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.65)] ring-1"
                    >
                      {photo}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Caption row: counter · look · actions */}
        <div className="mt-16 md:mt-20">
          <div className="grid items-center gap-8 text-center md:grid-cols-[auto_1fr_auto] md:gap-10 md:text-left">
            <p className="font-display text-ivory/40 text-2xl [font-variant-numeric:lining-nums_tabular-nums]">
              <span className="text-gold-soft text-5xl font-light italic md:text-6xl">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="mx-1">/</span>
              {String(n).padStart(2, "0")}
            </p>

            <p
              key={current.code}
              aria-live="polite"
              className="md:border-ivory/12 motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both] md:border-l md:pl-10"
            >
              <span className="text-gold-soft block text-[0.62rem] tracking-[0.28em] uppercase">
                Look {String(active + 1).padStart(2, "0")} · {current.p.code}
              </span>
              <span className="font-display mt-1.5 block text-4xl leading-tight font-light md:text-[2.8rem]">
                {current.look}
              </span>
              <span className="text-ivory/60 mt-1 block text-sm">
                {current.p.name} · {current.p.metal}
              </span>
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:justify-end">
              <Link
                href={productsHref(current.p.category)}
                className="group bg-gold-soft text-ink hover:bg-ivory inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm tracking-wide transition-colors duration-300"
              >
                View piece
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="border-ivory/30 hover:border-ivory inline-flex items-center rounded-full border px-7 py-3.5 text-sm tracking-wide transition-colors duration-300"
              >
                Full collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
