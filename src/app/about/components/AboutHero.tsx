"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";
import { ArrowIcon } from "@/components/icons";
import { useCatalog } from "@/components/CatalogProvider";
import { img } from "./shared";

export default function AboutHero() {
  const { heroTag: Heading } = useCatalog();
  const root = useRef<HTMLElement>(null);
  const tone = "44 21 50"; // --color-plum (#2c1532)

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".ah-bg", { scale: 1.12, duration: 2.2 }, 0)
          .from(".ah-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
          .from(".ah-fade", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.35);

        gsap.to(".ah-bg", {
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
          src={img("HNS588")}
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
            src={img("HNS588")}
            alt="Model wearing a 14K rose-gold ruby necklace and matching earrings"
            width={PHOTO.width}
            height={PHOTO.height}
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="ah-bg absolute inset-0 size-full object-cover will-change-transform max-md:object-[50%_38%] md:object-[50%_42%]"
          />
        </div>

        {/* legibility washes (matching Homepage Hero, with brand plum shade) */}
        <span aria-hidden="true" className="bg-plum/30 absolute inset-0 mix-blend-multiply" />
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
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-14 md:items-center md:px-10 md:pt-20 md:pb-0">
          <div className="max-w-3xl">
            <p className="ah-fade text-gold-soft flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
              <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
              Est. {site.established} · {site.name} {site.byline.toLowerCase()}
            </p>
            <Heading className="font-display mt-4 text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[0.94] font-light tracking-[-0.01em]">
              <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="block sm:whitespace-nowrap">Built from passion,</span>
              </span>
              <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="text-gold-soft block italic sm:whitespace-nowrap">
                  defined by purity
                </span>
              </span>
            </Heading>
            <p className="ah-fade text-ivory/80 mt-4 max-w-md text-[1.02rem] leading-relaxed">
              From Karol Bagh, New Delhi, {site.name} {site.byline.toLowerCase()} brings
              IGI-certified, manufacturer-direct diamond jewellery straight to you.
            </p>
            <div className="ah-fade mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300"
              >
                Book consultation
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300"
              >
                Explore collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
