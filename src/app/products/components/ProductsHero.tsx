"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { useCatalog } from "@/components/CatalogProvider";

export default function ProductsHero() {
  const root = useRef<HTMLElement>(null);
  const { products, collections, byCode, heroTag: Heading } = useCatalog();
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
        className="relative mx-auto flex min-h-[84svh] max-w-7xl items-end px-5 pt-40 pb-10 sm:pt-48 md:h-full md:min-h-0 md:items-center md:px-10 md:pt-20 md:pb-0"
      >
        <div className="w-full max-w-xl">
          <p className="prh-fade text-gold-soft flex items-center gap-3 text-[0.68rem] font-medium tracking-[0.28em] uppercase sm:text-[0.7rem] sm:tracking-[0.32em]">
            <span className="bg-gold-soft h-px w-6 sm:w-8" aria-hidden="true" />
            {products.length} pieces · {collections.length} collections
          </p>
          <Heading className="font-display mt-3 text-[clamp(2.5rem,6.6vw,6.2rem)] leading-[0.92] font-light tracking-[-0.01em] md:mt-4">
            <span className="prh-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
              <span className="block">Rose gold</span>
            </span>
            <span className="prh-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
              <span className="text-gold-soft block italic">&amp; 22K gold</span>
            </span>
          </Heading>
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
            {collections.map((c) => (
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
