"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO, type CategoryId } from "@/data/products";
import { useCatalog } from "@/components/CatalogProvider";
import { whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";

/** Campaign slides. `focus` = object-position so the jewellery stays in frame on wide screens. */
const slides: {
  /** Product code from the sheet; omit for mood photos that have no code. */
  code?: string;
  /** For slides without a code: photo path in /public and its alt text. */
  image?: string;
  alt?: string;
  label: string;
  eyebrow: string;
  lines: [string, string];
  sub: string;
  filter?: CategoryId;
  cta: string;
  focus: string;
  /** Deep shade of the photo's own edge colour, "r g b" — tints the text side so it blends. */
  tone: string;
}[] = [
  {
    code: "HNS597",
    label: "Rose Gold",
    eyebrow: "14K Rose Gold Necklaces",
    lines: ["Rose gold,", "worn your way"],
    sub: "Stone-set necklaces with a soft blush finish — for evenings, gatherings and everything between.",
    filter: "rose-necklaces",
    cta: "Shop rose gold",
    focus: "md:object-[50%_45%]",
    tone: "22 17 14", // original deep ink — the reference blend
  },
  {
    image: "/hero/festive-gold.jpg",
    alt: "Model in warm light wearing a gold choker necklace and earrings",
    label: "Festive",
    eyebrow: "Festive Gold",
    lines: ["Warm light,", "golden hour"],
    sub: "Chokers and necklaces with the glow that festivals and family celebrations call for.",
    filter: "gold-necklaces",
    cta: "Shop gold necklaces",
    focus: "md:object-[50%_50%]",
    tone: "28 15 11",
  },
  {
    code: "SRCH2688",
    label: "22K Heritage",
    eyebrow: "22K Yellow Gold",
    lines: ["Heritage,", "made in 22K"],
    sub: "Rich yellow-gold necklaces made for weddings, festivals and the pieces you pass down.",
    filter: "gold-necklaces",
    cta: "Shop 22K gold",
    focus: "md:object-[50%_50%]",
    tone: "38 18 12", // deep rust — from terracotta backdrop
  },
  {
    image: "/hero/emerald.jpg",
    alt: "Model wearing a green-stone necklace with matching earrings",
    label: "Green Stones",
    eyebrow: "Coloured-Stone Necklaces",
    lines: ["Green that", "holds the light"],
    sub: "Deep green stones in fine settings — made to be the first thing anyone notices.",
    cta: "View catalogue",
    focus: "md:object-[50%_45%]",
    tone: "24 18 17",
  },
  {
    code: "H-LR3445",
    label: "Cocktail Rings",
    eyebrow: "Cocktail Rings · 14K Rose Gold",
    lines: ["One ring.", "Every eye."],
    sub: "Statement rings designed to be noticed — from dual-finger designs to coloured-stone centrepieces.",
    filter: "rings",
    cta: "Shop rings",
    focus: "md:object-[50%_50%]",
    tone: "36 12 14", // deep crimson — from red lehenga
  },
  {
    image: "/hero/ruby.jpg",
    alt: "Model wearing a red-stone statement necklace",
    label: "Red Stones",
    eyebrow: "Statement Necklaces",
    lines: ["A flash", "of crimson"],
    sub: "Bold red stones set to frame the neckline — for evenings that deserve something more.",
    cta: "View catalogue",
    focus: "md:object-[50%_40%]",
    tone: "26 18 16",
  },
  {
    code: "DSET1985",
    label: "Bridal",
    eyebrow: "The Bridal Edit",
    lines: ["For the day", "you'll remember"],
    sub: "Necklaces chosen to complete the look — and to be kept long after the celebrations end.",
    filter: "gold-necklaces",
    cta: "Shop bridal",
    focus: "md:object-[50%_55%]",
    tone: "32 21 17", // deep cocoa — from warm skin tones
  },
  {
    image: "/hero/choker.jpg",
    alt: "Model wearing a red-stone choker with matching earrings",
    label: "Chokers",
    eyebrow: "Statement Chokers",
    lines: ["Close to", "the heart"],
    sub: "Chokers that sit right at the collarbone — layered stones, worn with confidence.",
    cta: "View catalogue",
    focus: "md:object-[50%_40%]",
    tone: "30 24 27",
  },
];

const DURATION = 9; // seconds per slide

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { byCode, heroTag: Heading } = useCatalog();
  const [index, setIndex] = useState(0);
  const prev = useRef(0);
  const timer = useRef<gsap.core.Tween | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);

  // Intro + cross-fade transition between slides
  useGSAP(
    () => {
      const el = root.current!;
      const slideEls = el.querySelectorAll<HTMLElement>(".hero-slide");
      const next = slideEls[index];
      const from = prev.current;
      const first = from === index; // initial mount
      prev.current = index;

      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });

      if (!window.matchMedia(MOTION_OK).matches) {
        slideEls.forEach((s, i) =>
          gsap.set(s, { autoAlpha: i === index ? 1 : 0, zIndex: i === index ? 2 : 0 }),
        );
        return;
      }

      const img = next.querySelector(".hero-img");
      const copy = next.querySelectorAll(".slide-line > span, .slide-fade");

      // Stop any in-flight transition where it is (no snapping), so two never fight over a slide
      tlRef.current?.kill();
      slideEls.forEach((s, i) => gsap.set(s, { zIndex: i === index ? 2 : i === from ? 1 : 0 }));
      // A slide caught mid-transition by a quick click fades out from its current opacity
      slideEls.forEach((s, i) => {
        if (i !== index && i !== from && Number(gsap.getProperty(s, "opacity")) > 0) {
          gsap.to(s, { autoAlpha: 0, duration: 1.2, ease: "power2.out", overwrite: true });
        }
      });

      const tl = gsap.timeline();
      tlRef.current = tl;
      if (first) {
        slideEls.forEach((s, i) => gsap.set(s, { autoAlpha: i === index ? 1 : 0 }));
        tl.fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.out" }, 0);
      } else {
        const out = slideEls[from];
        // outgoing: copy lifts away, photo eases back while fading
        tl.to(
          out.querySelectorAll(".slide-line > span, .slide-fade"),
          { yPercent: -30, opacity: 0, duration: 0.9, ease: "power2.in", stagger: 0.04 },
          0,
        )
          .to(
            out.querySelector(".hero-img"),
            { scale: 1.06, duration: 2.6, ease: "power2.inOut" },
            0,
          )
          .to(out, { autoAlpha: 0, duration: 2.2, ease: "power2.inOut", overwrite: "auto" }, 0.3)
          // incoming: cross-fades in from a soft zoom
          .fromTo(
            next,
            { autoAlpha: Math.min(0.999, Number(gsap.getProperty(next, "opacity")) || 0) },
            { autoAlpha: 1, duration: 2.2, ease: "power2.inOut", overwrite: "auto" },
            0.3,
          );
      }
      // slow push-in for the whole time the slide is on screen
      tl.fromTo(
        img,
        { scale: 1.12 },
        { scale: 1, duration: DURATION + 2.5, ease: "power1.out" },
        first ? 0 : 0.3,
      );
      tl.fromTo(
        copy,
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.6, ease: "expo.out", stagger: 0.12 },
        first ? 0.6 : 1.2,
      );
    },
    { scope: root, dependencies: [index] },
  );

  // Autoplay: always on; restarts its countdown after manual navigation
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    timer.current?.kill();
    timer.current = gsap.delayedCall(DURATION, () => go(index + 1));
    return () => {
      timer.current?.kill();
    };
  }, [index, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section
      id="top"
      ref={root}
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onKeyDown={onKey}
      className="bg-plum text-ivory relative h-[92svh] min-h-[36rem] overflow-hidden md:h-svh"
    >
      <div data-hero className="absolute inset-0">
        {slides.map((s, i) => {
          const p = s.code ? byCode(s.code) : undefined;
          const src = s.image ?? p!.image;
          const alt = s.alt ?? `${p!.name} ${p!.code}, ${p!.metal}`;
          const active = i === index;
          return (
            <div
              key={s.label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
              aria-hidden={!active}
              inert={!active}
              className="hero-slide absolute inset-0 overflow-hidden will-change-[opacity] [backface-visibility:hidden]"
              style={{ backgroundColor: `rgb(${s.tone})` }}
            >
              {/* ambient backdrop: same photo, blurred, over the slide's own tone */}
              <Image
                src={src}
                alt=""
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="40vw"
                loading="eager"
                className="absolute inset-0 hidden size-full scale-125 transform-gpu object-cover blur-2xl brightness-[0.45] md:block"
              />
              {/* sharp photo on the right, fading into the backdrop */}
              <div className="absolute inset-x-0 top-0 h-[64%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[62%] md:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
                <Image
                  src={src}
                  alt={alt}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  sizes="(min-width: 768px) 62vw, 100vw"
                  className={`hero-img absolute inset-0 size-full object-cover will-change-transform max-md:object-[50%_22%] ${s.focus}`}
                />
              </div>
              {/* legibility washes */}
              <span
                aria-hidden="true"
                className="absolute inset-0 max-md:hidden"
                style={{
                  background: `linear-gradient(to right, rgb(${s.tone} / 0.7) 0%, rgb(${s.tone} / 0.25) 50%, transparent 100%)`,
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/4 md:hidden"
                style={{
                  background: `linear-gradient(to top, rgb(${s.tone} / 0.96), rgb(${s.tone} / 0.55) 45%, transparent)`,
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 hidden h-1/3 md:block"
                style={{
                  background: `linear-gradient(to top, rgb(${s.tone} / 0.6), rgb(${s.tone} / 0.1) 50%, transparent)`,
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-40"
                style={{
                  background: `linear-gradient(to bottom, rgb(${s.tone} / 0.5), transparent)`,
                }}
              />

              {/* copy */}
              <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-28 md:items-center md:px-10 md:pb-0">
                <div className="max-w-xl">
                  <p className="slide-fade text-gold-soft flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
                    <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
                    {s.eyebrow}
                  </p>
                  {i === 0 ? (
                    <Heading className="font-display mt-4 text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.92] font-light tracking-[-0.01em]">
                      <span className="slide-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                        <span className="block">{s.lines[0]}</span>
                      </span>
                      <span className="slide-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                        <span className="text-gold-soft block italic">{s.lines[1]}</span>
                      </span>
                    </Heading>
                  ) : (
                    <h2 className="font-display mt-4 text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.92] font-light tracking-[-0.01em]">
                      <span className="slide-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                        <span className="block">{s.lines[0]}</span>
                      </span>
                      <span className="slide-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                        <span className="text-gold-soft block italic">{s.lines[1]}</span>
                      </span>
                    </h2>
                  )}
                  <p className="slide-fade text-ivory/80 mt-5 hidden max-w-md text-[0.98rem] leading-relaxed sm:block md:text-[1.05rem]">
                    {s.sub}
                  </p>
                  <div className="slide-fade mt-7 flex flex-wrap items-center gap-3 md:mt-8">
                    <a
                      href="#catalogue"
                      data-filter={s.filter ?? "all"}
                      className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
                    >
                      {s.cta}
                      <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                    <a
                      href={whatsappLink(p ? enquiryText(p.code, p.name) : enquiryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase backdrop-blur-sm transition-colors duration-300"
                    >
                      <WhatsAppIcon className="size-4" />
                      {p ? `Enquire · ${p.code}` : "Enquire"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Corner controls: counter + arrows */}
      <div className="absolute right-5 bottom-6 z-10 flex items-center gap-4 md:right-10 md:bottom-10">
        <p
          className="font-display text-ivory/80 text-lg [font-variant-numeric:lining-nums_tabular-nums]"
          aria-live="polite"
        >
          <span className="text-ivory relative inline-block overflow-hidden align-bottom">
            <span
              key={index}
              className="block motion-safe:animate-[countin_0.9s_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </span>
          <span className="text-ivory/40 mx-1.5">/</span>
          <span className="text-ivory/50">{String(slides.length).padStart(2, "0")}</span>
        </p>
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="border-ivory/35 hover:border-ivory hover:bg-ivory hover:text-ink grid size-11 place-items-center rounded-full border backdrop-blur-sm transition-colors duration-300 md:size-12"
        >
          <ArrowIcon className="size-4 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="border-ivory/35 hover:border-ivory hover:bg-ivory hover:text-ink grid size-11 place-items-center rounded-full border backdrop-blur-sm transition-colors duration-300 md:size-12"
        >
          <ArrowIcon className="size-4" />
        </button>
      </div>
    </section>
  );
}
