"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";
import { brand, img } from "./shared";

// TODO(client): swap the photos for real ones (Dadri store, Karol Bagh office, workshop, launch).
const milestones = [
  {
    year: "2007",
    place: "Dadri",
    title: "A first-generation beginning in Dadri",
    body: `Without a family background in the trade, ${site.founder} stepped into the retail jewellery industry by opening Govind Gems and Jewellers in Dadri (near Greater Noida). Starting from scratch taught us the true value of customer trust, fair pricing, and personal relationships.`,
    photo: img("DSET1828"),
    alt: "Model wearing a 22K yellow-gold heritage necklace",
  },
  {
    year: "2011 – 2017",
    place: "Karol Bagh",
    title: "Moving to Karol Bagh & mastering loose diamonds",
    body: "Driven by ambition to grow, we shifted operations to Karol Bagh, New Delhi, focusing on the wholesale loose diamond trade. Competing and succeeding in one of India's most established diamond markets sharpened our stone-sourcing network and quality standards.",
    photo: img("H-LR2364"),
    alt: "Hand wearing a stone-set cocktail ring",
  },
  {
    year: "2017",
    place: "Govind Impex",
    title: "Diamond jewellery manufacturing",
    body: "Building on our diamond-sourcing strength, we expanded into full-scale diamond jewellery manufacturing under Govind Impex, pairing technical stone selection with skilled craftsmanship.",
    photo: img("H-NS355"),
    alt: "Model wearing a rose-gold ruby necklace",
  },
  {
    year: "2023",
    place: "The brand",
    title: `Launching ${brand}`,
    body: `We launched our dedicated consumer retail brand, ${brand}, connecting our manufacturing expertise directly with modern jewellery buyers seeking certified quality, contemporary designs, and transparent value.`,
    photo: img("HNS588"),
    alt: "Model wearing a 14K rose-gold ruby necklace",
  },
];

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // the milestone crossing the middle of the screen drives the photo on the left
  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-step")));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".jr-rail", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: ".jr-list", start: "top 60%", end: "bottom 55%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const current = milestones[active];

  return (
    <section
      ref={root}
      id="journey"
      className="bg-plum text-ivory relative scroll-mt-0 overflow-clip py-24 md:py-32"
    >
      {/* subtle gold ambient glow on solid plum */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute top-1/3 -left-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.14),transparent)]" />
      </div>
      {/* giant year watermark */}
      <p
        aria-hidden="true"
        key={current.year}
        className="font-display text-ivory/[0.035] pointer-events-none absolute right-6 bottom-[-2.5vw] text-[17vw] leading-none font-light italic select-none motion-safe:animate-[countin_0.9s_cubic-bezier(0.22,1,0.36,1)_both]"
      >
        {current.year.slice(0, 4)}
      </p>

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p
            data-reveal
            className="text-gold-soft flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.32em] uppercase"
          >
            <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
            Our journey
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.98] font-light"
          >
            From a small-town store to{" "}
            <em className="text-gold-soft">certified diamond craftsmanship</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* sticky arch photo (large screens) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block lg:self-start">
            <div className="relative mx-auto w-full max-w-[27rem]">
              <div
                aria-hidden="true"
                className="border-gold-soft/45 absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border"
              />
              <div className="bg-plum-soft relative aspect-[4/5] overflow-hidden rounded-t-full shadow-[0_40px_70px_-30px_rgb(0_0_0/0.7)]">
                {milestones.map((m, i) => (
                  <Image
                    key={m.year}
                    src={m.photo}
                    alt={i === active ? m.alt : ""}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="27rem"
                    className={`ease-lux absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1.1s] ${
                      i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                  />
                ))}
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgb(44_21_50/0.85),transparent)]" />
                <div
                  key={current.year}
                  className="absolute inset-x-0 bottom-7 text-center motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
                >
                  <p className="text-gold-soft text-[0.62rem] tracking-[0.3em] uppercase">
                    {current.place}
                  </p>
                  <p className="font-display mt-1 text-4xl font-light italic">{current.year}</p>
                </div>
              </div>
              {/* progress dots */}
              <div className="mt-8 flex items-center justify-center gap-2" aria-hidden="true">
                {milestones.map((m, i) => (
                  <span
                    key={m.year}
                    className={`ease-lux h-px transition-all duration-700 ${
                      i === active ? "bg-gold-soft w-10" : "bg-ivory/25 w-5"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* timeline */}
          <ol className="jr-list relative lg:col-span-6 lg:col-start-7">
            <span
              aria-hidden="true"
              className="bg-ivory/15 absolute top-3 bottom-3 left-[0.42rem] w-px"
            />
            <span
              aria-hidden="true"
              className="jr-rail bg-gold-soft absolute top-3 bottom-3 left-[0.42rem] w-px"
            />
            {milestones.map((m, i) => (
              <li
                key={m.year}
                data-step={i}
                data-reveal
                className="relative pb-16 pl-10 last:pb-0 md:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`ease-lux absolute top-2 left-0 size-[0.9rem] rounded-full border-2 transition-colors duration-500 ${
                    i <= active ? "border-gold-soft bg-gold-soft" : "border-gold-soft bg-plum"
                  }`}
                />
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-gold-soft text-3xl leading-none italic [font-variant-numeric:lining-nums]">
                    {m.year}
                  </span>
                  <span className="text-ivory/45 text-[0.62rem] tracking-[0.28em] uppercase">
                    {m.place}
                  </span>
                </p>
                {/* inline photo on smaller screens */}
                <div className="bg-plum-soft relative mt-5 aspect-[4/3] overflow-hidden rounded-t-[10rem] lg:hidden">
                  <Image
                    src={m.photo}
                    alt={m.alt}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="(min-width: 768px) 80vw, 100vw"
                    className="absolute inset-0 size-full object-cover object-[50%_25%]"
                  />
                </div>
                <h3 className="font-display mt-4 text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-balance">
                  {m.title}
                </h3>
                <p className="text-ivory/70 mt-3 leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
