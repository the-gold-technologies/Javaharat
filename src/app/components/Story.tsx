"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO, type CategoryId } from "@/data/products";
import { ArrowIcon } from "@/components/icons";

/**
 * "Two golds, one standard" — offset editorial zig-zag: rose gold (photo left,
 * text right) then 22K (text left, photo right). Purity figures are the
 * standard definitions (karat / 24); nothing here is a shop claim.
 */
const golds: {
  karat: string;
  label: string;
  title: [string, string];
  body: string;
  purity: number;
  image: string;
  focus: string;
  alt: string;
  filter: CategoryId;
  cta: string;
}[] = [
  {
    karat: "14K",
    label: "Rose gold · Fineness 585",
    title: ["Soft, blush and", "made to hold stones"],
    body: "Gold alloyed with copper gives rose gold its warm blush. The extra alloy makes it harder-wearing — ideal for cocktail rings and stone-set necklaces worn often.",
    purity: 58.5,
    image: "/products/ALR619.jpg",
    focus: "object-[50%_78%]",
    alt: "Hands wearing a 14K rose-gold cocktail ring with a blue stone",
    filter: "rose-necklaces",
    cta: "Explore rose gold",
  },
  {
    karat: "22K",
    label: "Yellow gold · Fineness 916",
    title: ["Deep, rich and", "made to be handed down"],
    body: "With more pure gold in every gram, 22K has the deep yellow of tradition — the metal of bridal and festive necklaces, chosen to be kept for generations.",
    purity: 91.6,
    image: "/products/SRCH2688.jpg",
    focus: "object-[50%_55%]",
    alt: "Model wearing a 22K yellow-gold necklace",
    filter: "gold-necklaces",
    cta: "Explore 22K gold",
  },
];

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".ed-row").forEach((row, i) => {
          const st = { trigger: row, start: "top 72%", once: true };
          const fromLeft = i % 2 === 0;

          // photo unveils sideways from its own edge
          gsap.from(row.querySelector(".ed-photo"), {
            clipPath: fromLeft ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: st,
          });
          gsap.from(row.querySelectorAll(".ed-copy > *"), {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.09,
            delay: 0.35,
            scrollTrigger: st,
          });
          gsap.fromTo(
            row.querySelector(".ed-bar"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.8, ease: "expo.out", delay: 0.6, scrollTrigger: st },
          );

          // outlined numeral drifts against the scroll
          gsap.fromTo(
            row.querySelector(".ed-num"),
            { yPercent: 25 },
            {
              yPercent: -25,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="guide" ref={root} className="relative scroll-mt-16 overflow-hidden py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Heading */}
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow">
              Two golds, one standard
            </p>
            <h2
              data-reveal
              className="font-display mt-3 text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[1.05] font-light"
            >
              Blush-toned <em className="text-gold-deep">rose gold</em> for today. Rich{" "}
              <em className="text-gold-deep">22K</em> for tradition.
            </h2>
          </div>
          <div data-reveal className="max-w-sm lg:col-span-4 lg:col-start-9">
            <p className="text-ink/65 text-[0.95rem] leading-relaxed">
              Karat measures how much of a piece is pure gold, out of 24 — here is what each one
              means for what you wear.
            </p>
            <Link
              href="/about"
              className="group border-plum/25 hover:border-plum hover:bg-plum hover:text-ivory mt-5 inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm transition-colors duration-300"
            >
              About us
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Zig-zag rows */}
        <div className="mt-12 space-y-16 md:mt-14 lg:space-y-28">
          {golds.map((g, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={g.karat}
                className="ed-row relative grid items-center gap-10 lg:grid-cols-12 lg:gap-x-20"
              >
                {/* Photo */}
                <div
                  className={`relative lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}
                >
                  <div className="ed-photo bg-sand relative aspect-5/4 overflow-hidden lg:aspect-auto lg:h-[33rem]">
                    <Image
                      src={g.image}
                      alt={g.alt}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      data-parallax="0.14"
                      className={`absolute inset-x-0 top-[-8%] h-[116%] w-full object-cover ${g.focus}`}
                    />
                  </div>
                  {/* caption tab on the photo edge */}
                  <span
                    className={`bg-ivory text-ink/60 absolute -bottom-4 px-4 py-2 text-[0.6rem] tracking-[0.3em] uppercase shadow-sm ${
                      flip ? "right-6" : "left-6"
                    }`}
                  >
                    {g.karat} · {g.purity}% gold
                  </span>
                </div>

                {/* Copy */}
                <div
                  className={`relative lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}
                >
                  {/* outlined numeral behind the text */}
                  <span
                    aria-hidden="true"
                    className={`ed-num font-display pointer-events-none absolute bottom-full mb-[-0.12em] hidden text-[5.5rem] leading-none font-light text-transparent [font-variant-numeric:lining-nums] select-none [-webkit-text-stroke:1px_rgb(168_130_63/0.32)] md:text-[7.5rem] lg:block ${
                      flip ? "right-0" : "-left-3"
                    }`}
                  >
                    {g.karat}
                  </span>

                  <div className="ed-copy relative">
                    <p className="eyebrow">{g.label}</p>
                    <h3 className="font-display mt-3 text-[2.1rem] leading-[1.08] font-light md:text-[2.6rem]">
                      {g.title[0]}
                      <br />
                      <em className="text-gold-deep">{g.title[1]}</em>
                    </h3>
                    <p className="text-ink/70 mt-4 max-w-lg text-[1.05rem] leading-relaxed">
                      {g.body}
                    </p>

                    <div className="mt-6 max-w-md">
                      <div className="flex items-baseline justify-between text-[0.95rem]">
                        <span className="text-ink/60">Pure gold content</span>
                        <span className="font-display text-gold-deep text-[1.7rem]">
                          {g.purity}%
                        </span>
                      </div>
                      <div className="bg-ink/12 mt-2 h-px">
                        <div
                          className="ed-bar bg-gold h-full origin-left"
                          style={{ width: `${g.purity}%` }}
                        />
                      </div>
                    </div>

                    <a
                      href="#catalogue"
                      data-filter={g.filter}
                      className="group text-ink mt-7 inline-flex items-center gap-3 text-[0.95rem] tracking-wide"
                    >
                      <span className="border-gold/60 group-hover:border-ink border-b pb-1 transition-colors">
                        {g.cta}
                      </span>
                      <span className="border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory grid size-9 place-items-center rounded-full border transition-colors duration-300">
                        <ArrowIcon className="size-4" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
