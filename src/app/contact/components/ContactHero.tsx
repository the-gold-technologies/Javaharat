"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { useCatalog } from "@/components/CatalogProvider";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export default function ContactHero() {
  const root = useRef<HTMLElement>(null);
  const { byCode, heroTag: Heading } = useCatalog();
  const hero = byCode("HNS597");
  const tone = "44 21 50"; // --color-plum (#2c1532)

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".ch-bg", { scale: 1.12, duration: 2.2 }, 0)
          .from(".ch-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
          .from(".ch-fade", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.35);

        gsap.to(".ch-bg", {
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
      className="bg-plum text-ivory relative h-[84svh] min-h-[34rem] overflow-hidden md:h-[88svh]"
    >
      <div data-hero className="absolute inset-0" style={{ backgroundColor: `rgb(${tone})` }}>
        {/* ambient backdrop: same photo, blurred, over the section's own tone */}
        <Image
          src={hero.image}
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          sizes="40vw"
          loading="eager"
          className="absolute inset-0 hidden size-full scale-125 transform-gpu object-cover blur-2xl brightness-[0.45] md:block"
        />
        {/* sharp photo on the right, fading into the backdrop */}
        <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[62%] md:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
          <Image
            src={hero.image}
            alt={`${hero.name} ${hero.code}, ${hero.metal}`}
            width={PHOTO.width}
            height={PHOTO.height}
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="ch-bg absolute inset-0 size-full object-cover object-[50%_45%] will-change-transform"
          />
        </div>

        {/* legibility washes (matching Homepage Hero, with brand plum shade) */}
        <span aria-hidden="true" className="bg-plum/25 absolute inset-0 mix-blend-multiply" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-32 size-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(96_48_108/0.38),transparent)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 max-md:hidden"
          style={{
            background: `linear-gradient(to right, rgb(${tone} / 0.85) 0%, rgb(${tone} / 0.42) 52%, transparent 100%)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/4 md:hidden"
          style={{
            background: `linear-gradient(to top, rgb(${tone} / 0.96), rgb(${tone} / 0.55) 45%, transparent)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-1/3 md:block"
          style={{
            background: `linear-gradient(to top, rgb(${tone} / 0.6), rgb(${tone} / 0.1) 50%, transparent)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40"
          style={{
            background: `linear-gradient(to bottom, rgb(${tone} / 0.5), transparent)`,
          }}
        />

        {/* copy */}
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-12 md:items-center md:px-10 md:pt-20 md:pb-0">
          <div className="max-w-xl">
            <p className="ch-fade text-gold-soft flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
              <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
              Visit {site.name}
            </p>
            <Heading className="font-display mt-4 text-[clamp(2.8rem,6.6vw,6.2rem)] leading-[0.92] font-light tracking-[-0.01em]">
              <span className="ch-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="block">We&apos;d love to</span>
              </span>
              <span className="ch-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="text-gold-soft block italic">hear from you</span>
              </span>
            </Heading>
            <p className="ch-fade text-ivory/80 mt-5 max-w-md text-[1.02rem] leading-relaxed">
              Ask about a piece, check today&apos;s price, or plan a visit to try it on. Send us a
              product code and we&apos;ll take it from there.
            </p>
            <div className="ch-fade mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink(enquiryText())}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
              >
                <PhoneIcon className="size-4" />
                Call us
              </a>
            </div>
            <p className="ch-fade text-ivory/65 mt-6 text-xs tracking-[0.14em] uppercase">
              <span className="text-gold-soft mr-2">Open</span>
              {site.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
