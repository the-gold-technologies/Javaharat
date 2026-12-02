"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products, categories, collectionsWithCounts, PHOTO } from "@/data/products";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";

/*
 * Products page sections below the catalogue. None of them appear on Home or About.
 * Styling notes (occasions, pairings, where a necklace sits) describe how the pieces
 * look in our photos — they are suggestions, not product specifications.
 */

const byCode = (code: string) => products.find((p) => p.code === code)!;

const codesMessage = (codes: string[], intro: string) =>
  `Hello ${site.name}, ${intro}\n\n${codes
    .map((c) => `• ${byCode(c).name} (${c})`)
    .join("\n")}\n\nCould you share the price and availability?`;

/* ───────────────────────── Hero (homepage-style blend) ───────────────────────── */

export function ProductsHero() {
  const root = useRef<HTMLElement>(null);
  const hero = byCode("DSET1967");
  const tone = "44 21 50"; // --color-plum (#2c1532)

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".prh-bg", { scale: 1.12, duration: 2.2 }, 0)
          .from(".prh-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
          .from(".prh-fade", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.35);

        gsap.to(".prh-bg", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="bg-plum text-ivory relative min-h-[84svh] overflow-hidden md:h-[88svh]"
      style={{ backgroundColor: `rgb(${tone})` }}
    >
      {/* ambient backdrop: same photo, blurred, over the section's own tone */}
      <Image
        src={hero.image}
        alt=""
        width={PHOTO.width}
        height={PHOTO.height}
        sizes="40vw"
        loading="eager"
        className="pointer-events-none absolute inset-0 hidden size-full scale-125 transform-gpu object-cover blur-2xl brightness-[0.45] md:block"
      />
      {/* sharp photo on the right (desktop) / top (mobile), fading into the backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[56%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[62%] md:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
        <Image
          src={hero.image}
          alt={`${hero.name} ${hero.code}, ${hero.metal}`}
          width={PHOTO.width}
          height={PHOTO.height}
          priority
          sizes="(min-width: 768px) 62vw, 100vw"
          className="prh-bg absolute inset-0 size-full object-cover object-[50%_40%] will-change-transform md:object-[50%_45%]"
        />
      </div>

      {/* legibility washes (matching Homepage Hero, with brand plum shade) */}
      <span
        aria-hidden="true"
        className="bg-plum/25 pointer-events-none absolute inset-0 mix-blend-multiply"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-32 size-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(96_48_108/0.35),transparent)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-md:hidden"
        style={{
          background: `linear-gradient(to right, rgb(${tone} / 0.85) 0%, rgb(${tone} / 0.42) 52%, transparent 100%)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] md:hidden"
        style={{
          background: `linear-gradient(to top, rgb(${tone}) 0%, rgb(${tone} / 0.85) 55%, transparent 100%)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 md:block"
        style={{
          background: `linear-gradient(to top, rgb(${tone} / 0.6), rgb(${tone} / 0.1) 50%, transparent)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 md:h-40"
        style={{
          background: `linear-gradient(to bottom, rgb(${tone} / 0.55), transparent)`,
        }}
      />

      {/* copy */}
      <div
        data-hero
        className="relative mx-auto flex min-h-[84svh] max-w-7xl items-end px-5 pt-40 pb-10 sm:pt-48 md:h-full md:min-h-0 md:items-center md:px-10 md:pt-0 md:pb-0"
      >
        <div className="w-full max-w-xl">
          <p className="prh-fade text-gold-soft flex items-center gap-3 text-[0.68rem] font-medium tracking-[0.28em] uppercase sm:text-[0.7rem] sm:tracking-[0.32em]">
            <span className="bg-gold-soft h-px w-6 sm:w-8" aria-hidden="true" />
            {products.length} pieces · {collectionsWithCounts.length} collections
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.5rem,6.6vw,6.2rem)] leading-[0.92] font-light tracking-[-0.01em] md:mt-4">
            <span className="prh-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
              <span className="block">Rose gold</span>
            </span>
            <span className="prh-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
              <span className="text-gold-soft block italic">&amp; 22K gold</span>
            </span>
          </h1>
          <p className="prh-fade text-ivory/80 mt-4 max-w-md text-[0.95rem] leading-relaxed md:mt-5 md:text-[1.02rem]">
            Pick a collection, open any piece for a closer look, and send us its code — we&apos;ll
            reply with price, weight and availability.
          </p>
          <div className="prh-fade mt-6 flex flex-wrap items-center gap-3 md:mt-8">
            <a
              href="#catalogue"
              data-filter="all"
              className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300 sm:px-7 sm:py-4 sm:text-[0.72rem] sm:tracking-[0.25em]"
            >
              Browse all
              <ArrowIcon className="ease-lux size-4 rotate-90 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
            <a
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300 sm:px-6 sm:py-4 sm:text-[0.72rem] sm:tracking-[0.25em]"
            >
              <WhatsAppIcon className="size-4" />
              Ask on WhatsApp
            </a>
          </div>
          <div className="prh-fade mt-5 flex flex-wrap gap-2 md:mt-7">
            {collectionsWithCounts.map((c) => (
              <a
                key={c.id}
                href="#catalogue"
                data-filter={c.id}
                className="border-ivory/25 bg-plum/45 text-ivory/85 hover:border-gold-soft hover:text-gold-soft rounded-full border px-3 py-1.5 text-[0.62rem] tracking-[0.16em] uppercase backdrop-blur-sm transition-colors duration-300 sm:px-3.5 sm:text-[0.65rem] sm:tracking-[0.18em]"
              >
                {c.name} · {c.count}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 0 · Up close (magnifier) ───────────────────────── */

/** Descriptions are what the photo shows, not specifications. */
const signature = [
  {
    code: "DSET233",
    title: "The layered gold pendant",
    detail:
      "A 22K yellow-gold layered necklace with an enamelled centrepiece and pearl jhumka drops.",
  },
  {
    code: "H-NS305",
    title: "Emerald-green rose gold",
    detail: "Green stones and pearl drops in 14K rose gold, with matching long earrings.",
  },
  {
    code: "H-LR3445",
    title: "The dual finger ring",
    detail: "A cocktail ring in 14K rose gold that spans two fingers, set with white stones.",
  },
] as const;

const ZOOM = 2.6;
const LENS = 180; // px

export function UpClose() {
  const [active, setActive] = useState(0);
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const s = signature[active];
  const p = byCode(s.code);
  const cat = categories.find((c) => c.id === p.category);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  const bgW = lens ? lens.w * ZOOM : 0;
  const bgH = lens ? lens.w * (PHOTO.height / PHOTO.width) * ZOOM : 0;
  const cropY = lens ? (bgH - lens.h * ZOOM) / 2 : 0;

  return (
    <section
      id="up-close"
      className="bg-ivory relative scroll-mt-16 overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.18),transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Photo with loupe */}
        <div className="lg:col-span-6">
          <div
            data-reveal
            onPointerMove={move}
            onPointerDown={move}
            onPointerLeave={() => setLens(null)}
            className="bg-sand relative aspect-[4/5] w-full cursor-zoom-in touch-none overflow-hidden"
          >
            <Image
              key={p.code}
              src={p.image}
              alt={`${p.name} ${p.code} in ${p.metal}`}
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="absolute inset-0 size-full object-cover motion-safe:animate-[countin_0.9s_cubic-bezier(0.22,1,0.36,1)_both]"
            />
            {lens && (
              <span
                aria-hidden="true"
                className="border-ivory ring-gold/60 pointer-events-none absolute rounded-full border-4 shadow-[0_20px_50px_-10px_rgb(22_17_14/0.55)] ring-1"
                style={{
                  width: LENS,
                  height: LENS,
                  left: lens.x - LENS / 2,
                  top: lens.y - LENS / 2,
                  backgroundImage: `url(${p.image})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: `${bgW}px ${bgH}px`,
                  backgroundPosition: `${-(lens.x * ZOOM - LENS / 2)}px ${-(lens.y * ZOOM + cropY - LENS / 2)}px`,
                }}
              />
            )}
            {!lens && (
              <span
                aria-hidden="true"
                className="bg-ivory/90 text-ink pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-[0.62rem] tracking-[0.22em] whitespace-nowrap uppercase backdrop-blur-sm"
              >
                Move over the photo to look closer
              </span>
            )}
            <span className="bg-plum text-ivory absolute top-4 left-4 px-2.5 py-1 text-[0.62rem] tracking-[0.2em] uppercase">
              {p.code}
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow">
            Up close
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
          >
            See every <em className="text-gold-deep">stone & setting</em>
          </h2>

          <div
            key={s.code}
            className="motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <p className="text-gold-deep mt-10 text-[0.65rem] tracking-[0.28em] uppercase">
              {cat?.name} · {p.metal}
            </p>
            <h3 className="font-display mt-2 text-3xl md:text-4xl">{s.title}</h3>
            <p className="text-ink/65 mt-3 max-w-md leading-relaxed">{s.detail}</p>
          </div>

          <div role="tablist" aria-label="Signature pieces" data-reveal className="mt-8 flex gap-3">
            {signature.map((x, i) => {
              const q = byCode(x.code);
              const on = i === active;
              return (
                <button
                  key={x.code}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`${x.title}, ${x.code}`}
                  onClick={() => setActive(i)}
                  className={`relative aspect-[3/4] w-20 cursor-pointer overflow-hidden rounded-t-full transition-all duration-500 md:w-24 ${
                    on
                      ? "ring-gold ring-offset-ivory ring-2 ring-offset-4"
                      : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={q.image}
                    alt=""
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="6rem"
                    className="absolute inset-0 size-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a
              href={whatsappLink(codesMessage([p.code], "I'd like to know about this piece:"))}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-plum text-ivory hover:bg-gold inline-flex items-center gap-3 px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300"
            >
              <WhatsAppIcon className="size-4" />
              Enquire about {p.code}
            </a>
            <a
              href="#catalogue"
              data-filter={p.category}
              className="group border-plum/30 hover:border-plum inline-flex items-center gap-3 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300"
            >
              See the collection
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 1 · Shop by occasion ───────────────────────── */

const occasions = [
  {
    id: "evening",
    label: "Evenings out",
    title: "Fine & understated",
    body: "Slim rose-gold lines with a single coloured drop — light enough for a dinner, a party or a black dress.",
    lead: "HNS597",
    codes: ["HNS597", "ONS52", "HNS550", "ALR619"],
  },
  {
    id: "cocktail",
    label: "Cocktail & sangeet",
    title: "Colour that catches light",
    body: "Ruby-red centres and statement rings in 14K rose gold, made for the nights before the wedding.",
    lead: "H-NS355",
    codes: ["H-NS355", "HNS588", "H-NS305", "H-LR3445"],
  },
  {
    id: "wedding",
    label: "Wedding & festive",
    title: "Heritage 22K gold",
    body: "Collars, chokers and layered necklaces in deep yellow gold — for the bride, and for every family occasion after.",
    lead: "DSET233",
    codes: ["DSET233", "SRCH2688", "DSET1985", "DSET1828"],
  },
] as const;

export function Occasions() {
  const [active, setActive] = useState(0);
  // hover intent: sweeping the pointer across panels doesn't open each one on the way
  const timer = useRef<number | undefined>(undefined);
  const hover = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(i), 90);
  };

  return (
    <section
      id="occasions"
      className="bg-ivory relative scroll-mt-16 overflow-hidden py-14 md:py-20"
    >
      <div className="mx-auto max-w-[84rem] px-5 md:px-8">
        {/* Header: title left, primary CTA right */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow">
              Shop by occasion
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
            >
              Dressed for <em className="text-gold-deep">the moment</em>
            </h2>
          </div>
          <div data-reveal className="lg:col-span-5 lg:pb-2">
            <p className="text-ink/65 max-w-sm">
              Tell us what you&apos;re dressing for and we&apos;ll send the pieces that suit it —
              with prices, on WhatsApp.
            </p>
            <a
              href={whatsappLink(
                `Hello ${site.name}, I'm looking for jewellery for (occasion). Could you suggest some pieces?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-plum mt-4 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-medium"
            >
              Tell us your occasion
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Panels: expand on hover/focus on large screens, stacked cards on small */}
        <ul className="mt-10 flex flex-col gap-3 lg:h-[38rem] lg:flex-row">
          {occasions.map((o, i) => {
            const lead = byCode(o.lead);
            const on = i === active;
            return (
              <li
                key={o.id}
                data-reveal
                onMouseEnter={() => hover(i)}
                onMouseLeave={() => window.clearTimeout(timer.current)}
                onFocus={() => setActive(i)}
                className={`group/panel bg-plum text-ivory relative min-h-[34rem] overflow-hidden transition-[flex-grow] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] lg:min-h-0 ${
                  on ? "lg:flex-[2.8]" : "lg:flex-1"
                }`}
              >
                {/*
                  The photo keeps one fixed width on large screens, so it never resizes while the
                  panel grows — it only glides from centred (closed) to the right edge (open).
                */}
                <div
                  className={`absolute inset-0 transition-[left,translate] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-[left,translate] lg:inset-auto lg:top-0 lg:h-full lg:w-104 ${
                    on ? "lg:left-full lg:-translate-x-full" : "lg:left-1/2 lg:-translate-x-1/2"
                  }`}
                >
                  <Image
                    src={lead.image}
                    alt={`${lead.name} ${lead.code}, ${lead.metal}`}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="(min-width: 1024px) 26rem, 100vw"
                    className={`ease-lux size-full object-cover object-[50%_40%] transition-transform duration-[1.6s] will-change-transform ${
                      on ? "lg:scale-100" : "lg:scale-[1.08]"
                    }`}
                  />
                  {/* left-edge blend into the plum copy area (open panel, large screens) */}
                  <span
                    aria-hidden="true"
                    className={`from-plum via-plum/70 absolute inset-y-0 left-0 hidden w-2/3 bg-linear-to-r via-35% to-transparent transition-opacity duration-700 lg:block ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                {/* soft glow behind the copy so it reads over the blend */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 -left-24 hidden size-120 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.12),transparent)] transition-opacity duration-700 lg:block ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* bottom fade: always on small screens, only on closed panels on large ones */}
                <span
                  aria-hidden="true"
                  className={`from-plum via-plum/50 absolute inset-0 bg-linear-to-t from-15% via-45% to-transparent to-75% transition-opacity duration-700 ${
                    on ? "lg:opacity-0" : "lg:opacity-90"
                  }`}
                />

                {/* Collapsed label (large screens, inactive) */}
                <div
                  aria-hidden={on}
                  className={`absolute inset-x-0 bottom-0 hidden p-6 transition-[opacity,translate] lg:block ${
                    on
                      ? "translate-y-3 opacity-0 duration-200"
                      : "translate-y-0 opacity-100 delay-300 duration-500"
                  }`}
                >
                  <span className="font-display text-gold-soft text-3xl italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-[0.65rem] tracking-[0.28em] uppercase">{o.label}</p>
                </div>

                {/* Full content */}
                <div
                  className={`ease-lux relative flex h-full flex-col justify-end p-6 transition-[opacity,translate] [text-shadow:0_1px_18px_rgb(44_21_50/0.55)] md:p-8 lg:w-[52%] lg:min-w-[20rem] lg:justify-center lg:pr-0 ${
                    on
                      ? "lg:translate-x-0 lg:opacity-100 lg:delay-350 lg:duration-700"
                      : "lg:pointer-events-none lg:-translate-x-4 lg:opacity-0 lg:duration-200"
                  }`}
                >
                  <p className="text-gold-soft flex items-center gap-3 text-[0.65rem] tracking-[0.28em] uppercase">
                    <span className="font-display text-2xl tracking-normal normal-case italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {o.label}
                  </p>
                  <h3 className="font-display mt-3 text-4xl leading-tight font-light md:text-5xl lg:text-[2.6rem]">
                    {o.title}
                  </h3>
                  <p className="text-ivory/75 mt-3 max-w-md text-sm leading-relaxed md:text-base">
                    {o.body}
                  </p>

                  {/* the edit */}
                  <ul className="mt-6 flex items-center">
                    {o.codes.map((c, k) => {
                      const p = byCode(c);
                      return (
                        <li key={c} className={k ? "-ml-3" : ""}>
                          <a
                            href="#catalogue"
                            data-filter={p.category}
                            title={`${p.name} · ${p.code}`}
                            aria-label={`${p.name} ${p.code} — show in catalogue`}
                            className="border-plum hover:border-gold-soft relative block size-14 overflow-hidden rounded-full border-2 transition-[border-color,translate] duration-300 hover:-translate-y-1 md:size-16"
                          >
                            <Image
                              src={p.image}
                              alt=""
                              width={PHOTO.width}
                              height={PHOTO.height}
                              sizes="4rem"
                              className="size-full object-cover object-[50%_40%]"
                            />
                          </a>
                        </li>
                      );
                    })}
                    <li className="text-ivory/60 ml-4 text-xs tracking-[0.15em] whitespace-nowrap uppercase">
                      {o.codes.length} pieces
                    </li>
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(
                        codesMessage(
                          [...o.codes],
                          `I'm looking for something for ${o.label.toLowerCase()}. I liked:`,
                        ),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gold-soft text-ink hover:bg-ivory inline-flex items-center gap-2.5 px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300"
                    >
                      <WhatsAppIcon className="size-4" />
                      Get prices
                    </a>
                    <a
                      href="#catalogue"
                      data-filter={lead.category}
                      className="group border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2.5 border px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300"
                    >
                      View pieces
                      <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 2 · Worn together ───────────────────────── */

const pairings = [
  {
    name: "Midnight blue",
    note: "A sapphire-blue cocktail ring echoes the blue drop of a fine rose-gold necklace.",
    codes: ["ONS52", "ALR619"],
  },
  {
    name: "Ruby & blush",
    note: "A red-centred necklace with the dual finger ring — one statement on the neck, one on the hand.",
    codes: ["H-NS355", "H-LR3445"],
  },
  {
    name: "Two golds",
    note: "A 22K collar with a rose-gold cocktail ring — warm yellow and soft blush, worn side by side.",
    codes: ["SRCH2688", "H-LR2364"],
  },
] as const;

export function Pairings() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".pr-card").forEach((card) => {
          gsap.from(card.querySelectorAll(".pr-photo"), {
            y: 60,
            opacity: 0,
            rotation: (i: number) => (i ? 6 : -4),
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.15,
            scrollTrigger: { trigger: card, start: "top 80%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="pairings"
      className="bg-plum text-ivory relative scroll-mt-16 overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.13),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p
            data-reveal
            className="text-gold-soft text-[0.72rem] font-medium tracking-[0.32em] uppercase"
          >
            Worn together
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
          >
            One necklace, <em className="text-gold-soft">one ring</em>
          </h2>
          <p data-reveal className="text-ivory/65 mx-auto mt-5 max-w-md">
            Pairs we like from the collection. Enquire about both in a single message.
          </p>
        </div>

        <ul className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-3 lg:gap-10">
          {pairings.map((pair, i) => {
            const [neck, ring] = pair.codes.map(byCode);
            return (
              <li key={pair.name} className="pr-card flex flex-col items-center text-center">
                <div className="relative w-full max-w-[22rem]">
                  <div className="pr-photo bg-plum-soft ring-gold-soft/20 relative ml-0 aspect-[3/4] w-[72%] overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)] ring-1">
                    <Image
                      src={neck.image}
                      alt={`${neck.name} ${neck.code}`}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="(min-width: 1024px) 16rem, 60vw"
                      className="size-full object-cover object-[50%_40%]"
                    />
                  </div>
                  <div className="pr-photo border-plum bg-plum-soft absolute right-0 -bottom-8 aspect-square w-[46%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-15px_rgb(0_0_0/0.6)]">
                    <Image
                      src={ring.image}
                      alt={`${ring.name} ${ring.code}`}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="10rem"
                      className={`size-full object-cover ${ring.code === "ALR619" ? "object-[50%_78%]" : "object-[50%_60%]"}`}
                    />
                  </div>
                  <span className="font-display text-gold-soft absolute top-4 right-2 text-5xl font-light italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display mt-16 text-3xl">{pair.name}</h3>
                <p className="text-ivory/65 mt-3 max-w-xs text-sm leading-relaxed">{pair.note}</p>
                <p className="text-gold-soft mt-5 text-[0.65rem] tracking-[0.25em] uppercase">
                  {neck.code} <span className="text-ivory/40 mx-1">+</span> {ring.code}
                </p>
                <a
                  href={whatsappLink(
                    codesMessage(
                      [...pair.codes],
                      `I'd like to know about this pair (${pair.name}):`,
                    ),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-ivory/30 hover:border-gold-soft hover:bg-gold-soft hover:text-ink mt-6 inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm transition-colors duration-300"
                >
                  <WhatsAppIcon className="size-4" />
                  Enquire about the pair
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
