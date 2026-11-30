"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { heroImages, PHOTO, products } from "@/data/products";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const lines = ["Gold that", "remembers", "the occasion."];
const featured = products.find((p) => heroImages.main.endsWith(`${p.code}.jpg`))!;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Intro. [data-hero] blocks start hidden via CSS (no flash before JS);
        // reveal them first, then animate their children.
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.set("[data-hero]", { opacity: 1 })
          .from(".hero-line > span", { yPercent: 115, duration: 1.4, stagger: 0.12 }, 0.2)
          .from(".hero-arch", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)", duration: 1.6, ease: "expo.inOut" }, 0)
          .from(".hero-arch img", { scale: 1.35, duration: 2.2 }, 0.3)
          .from(".hero-outline", { opacity: 0, scale: 0.94, duration: 1.4 }, 0.6)
          .from(".hero-inset", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.8)
          .from(".hero-badge", { scale: 0, rotate: -90, duration: 1.2, ease: "back.out(1.6)" }, 1.1)
          .from(".hero-tag", { x: 40, opacity: 0, duration: 1 }, 1.2)
          .from(".hero-fade", { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.8);

        // Scroll parallax. Targets are wrappers WITHOUT [data-hero], and every
        // tween is fromTo, so no start value is ever captured while hidden.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.fromTo(".hero-arch img", { yPercent: 0 }, { yPercent: 10, ease: "none", scrollTrigger: st });
        gsap.fromTo(".hero-inset-wrap", { yPercent: 0 }, { yPercent: -35, ease: "none", scrollTrigger: st });
        gsap.fromTo(".hero-copy-wrap", { yPercent: 0, opacity: 1 }, { yPercent: -14, opacity: 0.35, ease: "none", scrollTrigger: st });
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-28 pb-24 lg:flex lg:min-h-dvh lg:items-center lg:pt-24 lg:pb-16">
      {/* Background: warm glow + faint vertical guide lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 right-[-10%] size-200 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.45),transparent)]" />
        <div className="absolute bottom-[-30%] left-[-15%] size-160 rounded-full bg-[radial-gradient(closest-side,rgb(196_150_138/0.18),transparent)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="hero-copy-wrap lg:col-span-6">
          <div data-hero>
            <p className="hero-fade flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.32em] text-gold-deep uppercase">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              {site.tagline}
            </p>

            <h1 className="mt-7 font-display text-[clamp(3.4rem,7.6vw,7.4rem)] leading-[0.9] font-normal tracking-[-0.015em] text-ink">
              {lines.map((l, i) => (
                <span key={l} className="hero-line block overflow-hidden pb-[0.1em]">
                  <span className={`block ${i === 1 ? "pl-[0.6em] font-light text-gold-deep italic" : ""}`}>{l}</span>
                </span>
              ))}
            </h1>

            <p className="hero-fade mt-7 max-w-md text-[1.05rem] leading-relaxed text-ink/80">
              Stone-set cocktail rings and necklaces in <strong className="font-semibold text-ink">14K rose gold</strong>,
              and heritage necklaces in <strong className="font-semibold text-ink">22K yellow gold</strong> — for the
              days you will want to remember.
            </p>

            <div className="hero-fade mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#catalogue"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm tracking-wide text-ivory shadow-lg shadow-ink/15 transition-colors hover:bg-gold-deep"
              >
                Explore the collection
                <ArrowIcon className="size-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappLink(enquiryText())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-ivory/60 px-6 py-4 text-sm tracking-wide text-ink backdrop-blur-sm transition-colors hover:border-ink"
              >
                <WhatsAppIcon className="size-4 text-[#1f9d55]" />
                Enquire on WhatsApp
              </a>
            </div>

            <dl className="hero-fade mt-14 flex max-w-md divide-x divide-ink/15 border-t border-ink/15 pt-6">
              {[
                [String(products.length), "Pieces"],
                ["3", "Collections"],
                ["2", "Gold tones"],
              ].map(([n, l]) => (
                <div key={l} className="flex flex-1 flex-col px-5 first:pl-0">
                  <dt className="order-2 mt-1 text-[0.66rem] tracking-[0.25em] text-ink/60 uppercase">{l}</dt>
                  <dd className="order-1 font-display text-3xl text-ink md:text-4xl">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[30rem] lg:col-span-6 lg:mr-0 lg:max-w-[33rem]" data-hero>
          <div aria-hidden="true" className="hero-outline absolute -inset-4 rounded-t-full border border-gold/50" />
          <div className="hero-arch relative aspect-4/5 overflow-hidden rounded-t-full bg-sand shadow-[0_40px_80px_-30px_rgb(22_17_14/0.35)]">
            <Image
              src={heroImages.main}
              alt="Model wearing a stone-set rose-gold necklace with a green pendant"
              width={PHOTO.width}
              height={PHOTO.height}
              priority
              sizes="(min-width: 1024px) 33rem, 90vw"
              className="absolute inset-x-0 top-[-12%] h-[116%] w-full object-cover object-[50%_30%]"
            />
          </div>

          {/* Rotating badge */}
          <div className="hero-badge absolute -top-6 -right-4 grid size-28 place-items-center rounded-full bg-ink text-gold-soft shadow-xl md:-right-8 md:size-32">
            <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full motion-safe:animate-[spin_24s_linear_infinite]">
              <defs>
                <path id="hero-badge-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
              </defs>
              <text className="fill-current text-[8.2px] tracking-[0.3em] uppercase">
                <textPath href="#hero-badge-circle">Rose Gold · 22K Gold · Fine · </textPath>
              </text>
            </svg>
            <span className="font-display text-3xl text-gold-soft italic">{site.name[0]}</span>
          </div>

          {/* Inset photo */}
          <div className="hero-inset-wrap absolute -bottom-12 -left-4 w-[38%] max-w-52 md:-left-14">
            <div className="hero-inset overflow-hidden border-[6px] border-ivory shadow-2xl shadow-ink/25">
              <Image
                src={heroImages.inset}
                alt="Rose-gold necklace with green stones and matching earrings"
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="13rem"
                className="aspect-3/4 w-full object-cover"
              />
            </div>
          </div>

          {/* Featured product tag */}
          <a
            href={whatsappLink(enquiryText(featured.code, featured.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-tag group absolute right-3 bottom-8 flex items-center gap-4 rounded-full bg-ivory/85 py-2.5 pr-3 pl-5 shadow-xl shadow-ink/15 backdrop-blur-md md:-right-6"
          >
            <span className="leading-tight">
              <span className="block text-[0.6rem] tracking-[0.25em] text-gold-deep uppercase">Featured · {featured.code}</span>
              <span className="block font-display text-lg text-ink">{featured.name}</span>
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-ink text-ivory transition-colors group-hover:bg-gold-deep">
              <ArrowIcon className="size-4 -rotate-45" />
            </span>
          </a>
        </div>
      </div>

    </section>
  );
}
