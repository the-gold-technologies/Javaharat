"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { categories, products, PHOTO, productsHref } from "@/data/products";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon } from "@/components/icons";

/*
 * About page sections.
 * TODO(client): the "About the Shop" fields on the data sheet (story, USPs,
 * certifications, established year) are still empty. The copy below only states
 * what the site itself shows; swap in the family's own story once received.
 */

const img = (code: string) => `/products/${code}.jpg`;

/* ───────────────────────── Opening (dark) ───────────────────────── */

export function AboutHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            ".ah-main",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" },
            0,
          )
          .from(".ah-main img", { scale: 1.25, duration: 2.4 }, 0)
          .from(".ah-outline", { opacity: 0, x: -14, y: -14, duration: 1.6 }, 0.6)
          .from(".ah-small", { y: 50, opacity: 0, duration: 1.4, stagger: 0.15 }, 0.7)
          .from(".ah-tag", { y: 20, opacity: 0, duration: 1.2 }, 1.1)
          .from(".ah-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.2)
          .from(".ah-fade", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.4);
      });
    },
    { scope: root },
  );

  const small =
    "ah-small group bg-plum-soft absolute overflow-hidden border-[4px] border-plum ring-1 ring-gold-soft/30 shadow-[0_30px_50px_-25px_rgb(0_0_0/0.75)]";

  return (
    <section
      id="top"
      ref={root}
      className="bg-plum text-ivory relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 right-[-10rem] size-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.16),transparent)]" />
        <div className="border-gold-soft/[0.07] absolute top-1/2 right-[-4rem] size-[42rem] -translate-y-1/2 rounded-full border" />
      </div>

      <div
        data-hero
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10"
      >
        {/* Copy */}
        <div className="lg:col-span-6">
          <p className="ah-fade text-gold-soft flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
            <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
            {site.name} · {site.byline}
          </p>
          <h1 className="font-display mt-5 text-[clamp(2.9rem,6.2vw,6rem)] leading-[0.94] font-light tracking-[-0.01em]">
            <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.2em]">
              <span className="block">Jewels chosen</span>
            </span>
            <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.2em]">
              <span className="text-gold-soft block italic">to be kept</span>
            </span>
          </h1>
          <p className="ah-fade text-ivory/75 mt-6 max-w-md text-[1.02rem] leading-relaxed">
            Statement pieces in 14K rose gold and heritage necklaces in 22K yellow gold — shown as
            they are worn, quoted by code, and ready to try in store.
          </p>
          <div className="ah-fade mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Explore products
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Visit us
            </Link>
          </div>
        </div>

        {/* Collage */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto aspect-[10/11] w-full max-w-[34rem]">
            {/* large arch + gold outline */}
            <div
              aria-hidden="true"
              className="ah-outline border-gold-soft/40 absolute top-[3%] left-[22%] aspect-[3/4] w-[54%] translate-x-3.5 translate-y-3.5 rounded-t-full border"
            />
            <div className="ah-main group bg-plum-soft ring-gold-soft/25 absolute top-[3%] left-[22%] aspect-[3/4] w-[54%] overflow-hidden rounded-t-full shadow-[0_35px_70px_-25px_rgb(0_0_0/0.8)] ring-1">
              <Image
                src={img("H-NS355")}
                alt="Model wearing a 14K rose-gold necklace with red stones"
                width={PHOTO.width}
                height={PHOTO.height}
                priority
                sizes="(min-width: 1024px) 18rem, 54vw"
                className="ease-lux size-full object-cover object-[50%_32%] transition-transform duration-[1.2s] group-hover:scale-105"
              />
            </div>

            {/* top-right: cocktail ring close-up */}
            <div className={`${small} top-[8%] right-[2%] aspect-[4/5] w-[30%] rounded-t-full`}>
              <Image
                src={img("H-LR3445")}
                alt="14K rose-gold cocktail dual finger ring"
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="(min-width: 1024px) 10rem, 30vw"
                className="ease-lux size-full object-cover object-center transition-transform duration-[1.2s] group-hover:scale-105"
              />
            </div>

            {/* bottom-left: 22K necklace */}
            <div className={`${small} bottom-[2%] left-[2%] aspect-[4/5] w-[35%] rounded-t-full`}>
              <Image
                src={img("SRCH2688")}
                alt="Model wearing a 22K yellow-gold necklace"
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="(min-width: 1024px) 12rem, 35vw"
                className="ease-lux size-full object-cover object-[50%_20%] transition-transform duration-[1.2s] group-hover:scale-105"
              />
            </div>

            {/* tag */}
            <div className="ah-tag bg-ivory text-ink border-gold/25 absolute right-[6%] bottom-[10%] border px-5 py-3.5 shadow-[0_24px_40px_-22px_rgb(0_0_0/0.7)]">
              <p className="text-gold-deep text-[0.55rem] font-medium tracking-[0.28em] uppercase">
                Two purities
              </p>
              <p className="font-display mt-0.5 text-2xl leading-tight">14K · 22K</p>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="via-gold-soft/50 absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent to-transparent"
      />
    </section>
  );
}

/* ───────────────────────── Our name + figures ───────────────────────── */

const figures = [
  { n: "02", label: "Purities", detail: "14K rose & 22K yellow gold" },
  {
    n: String(categories.length).padStart(2, "0"),
    label: "Collections",
    detail: "Cocktail rings & necklaces",
  },
  {
    n: String(products.length).padStart(2, "0"),
    label: "Pieces",
    detail: "Curated in our catalogue",
  },
  { n: "01", label: "Enquiry", detail: "Single code on WhatsApp" },
];

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  // figures count up when they scroll into view
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".mf-num").forEach((el) => {
          const to = Number(el.dataset.to);
          const v = { n: 0 };
          gsap.to(v, {
            n: to,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(v.n)).padStart(2, "0");
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ivory relative overflow-hidden py-24 md:py-32">
      {/* faint plum glow + watermark word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(61_34_69/0.08),transparent)]"
      />
      <p
        aria-hidden="true"
        className="font-display text-plum/[0.04] pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 text-[22vw] leading-none whitespace-nowrap italic select-none"
      >
        jawāhirāt
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Photo composition */}
        <div data-reveal className="relative mx-auto w-[min(78vw,24rem)] lg:col-span-5">
          <div
            aria-hidden="true"
            className="border-gold/45 absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border"
          />
          <div className="bg-sand relative aspect-[3/4] overflow-hidden rounded-t-full">
            <Image
              src={img("DSET1967")}
              alt="Model wearing a 22K yellow-gold necklace"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 24rem, 78vw"
              data-parallax="0.12"
              className="absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover"
            />
          </div>
          <div className="border-ivory bg-sand absolute -right-6 -bottom-8 aspect-square w-[40%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-18px_rgb(44_21_50/0.5)] md:-right-12">
            <Image
              src={img("H-NS305")}
              alt="14K rose-gold necklace with green stones"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="10rem"
              className="size-full object-cover object-[50%_45%]"
            />
          </div>
        </div>

        {/* Copy + figures */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow">
            Our name
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.95] font-light"
          >
            Named for <em className="text-gold-deep">jewels</em>
          </h2>

          {/* TODO(client): confirm the meaning of the brand name */}
          <div data-reveal className="border-gold mt-8 border-l-2 pl-5">
            <p className="font-display text-2xl italic">
              jawāhirāt <span className="text-ink/45 text-base not-italic">(n.)</span>
            </p>
            <p className="text-ink/60 mt-1 text-sm tracking-wide">jewels · precious stones</p>
          </div>

          <p data-reveal className="text-ink/70 mt-8 max-w-lg text-[1.05rem] leading-relaxed">
            Rooted in the word for precious jewels, {site.name} {site.byline.toLowerCase()} brings
            together contemporary 14K rose-gold pieces and timeless 22K yellow-gold necklaces. Every
            design is photographed as it is worn and paired with its own code—so you can enquire
            with complete clarity.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {figures.map((f) => (
              <div
                key={f.label}
                data-reveal
                className="group bg-plum text-ivory ease-lux relative overflow-hidden px-5 py-6 transition-transform duration-500 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-24 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.25),transparent)]"
                />
                <dt className="text-gold-soft/80 text-[0.6rem] font-medium tracking-[0.28em] uppercase">
                  {f.label}
                </dt>
                <dd
                  data-to={Number(f.n)}
                  className="mf-num font-display text-gold-soft mt-2 text-5xl leading-none font-light [font-variant-numeric:lining-nums_tabular-nums]"
                >
                  {f.n}
                </dd>
                <dd className="text-ivory/65 mt-2 text-xs leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── What you can expect ───────────────────────── */

const promises: {
  title: string;
  body: string;
  photo: string;
  alt: string;
  caption: string;
  cta: string;
  href: string;
  external?: boolean;
  /** tilt (deg) and vertical offset on large screens — gives the pinned-board look */
  tilt: number;
  drop: string;
}[] = [
  {
    title: "Every piece, by code",
    body: "One code per piece — quote it, and we know exactly which one.",
    photo: img("H-LR3445"),
    alt: "Hands wearing a rose-gold cocktail dual finger ring",
    caption: "H-LR3445",
    cta: "Browse by code",
    href: "/products",
    tilt: -6,
    drop: "lg:mt-0",
  },
  {
    title: "Photographed as worn",
    body: "Shown on, not on a stand, so you see its real size and drape.",
    photo: img("HNS588"),
    alt: "Model wearing a 14K rose-gold necklace",
    caption: "HNS588",
    cta: "See the collection",
    href: "/products",
    tilt: 3,
    drop: "lg:mt-28",
  },
  {
    title: "Priced on the day",
    body: "Quoted on its weight at the day's gold rate.",
    photo: img("DSET233"),
    alt: "Model wearing a 22K yellow-gold necklace",
    caption: "DSET233",
    cta: "Ask today's price",
    href: whatsappLink(enquiryText()),
    external: true,
    tilt: -3,
    drop: "lg:mt-8",
  },
  {
    title: "Try before you decide",
    body: "Send the codes ahead — we'll have them ready to try.",
    photo: "/hero/choker.jpg",
    alt: "Model wearing a red-stone choker",
    caption: "Try it on",
    cta: "Plan a visit",
    href: "/contact",
    tilt: 6,
    drop: "lg:mt-36",
  },
];

/** Handcrafted brass-gold push-pin anchored to the polaroid's top border. */
function Pin({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-8 w-9 -translate-x-1/2"
    >
      <defs>
        <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16110e" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#16110e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#16110e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7a5b24" />
          <stop offset="35%" stopColor="#dfc792" />
          <stop offset="70%" stopColor="#a8823f" />
          <stop offset="100%" stopColor="#5e4418" />
        </linearGradient>
        <linearGradient id={`${id}-neck`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6e511e" />
          <stop offset="40%" stopColor="#d6bd8a" />
          <stop offset="100%" stopColor="#5e4418" />
        </linearGradient>
        <radialGradient id={`${id}-head`} cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fcf3dc" />
          <stop offset="30%" stopColor="#e2ca96" />
          <stop offset="72%" stopColor="#a8823f" />
          <stop offset="100%" stopColor="#694d1c" />
        </radialGradient>
      </defs>

      {/* soft cast shadow on the paper */}
      <ellipse cx="19.5" cy="24.5" rx="9" ry="4.5" fill={`url(#${id}-shadow)`} />
      {/* pinhole where the pin meets the card */}
      <ellipse cx="18" cy="24.2" rx="1.8" ry="0.85" fill="#2a211c" opacity="0.45" />

      {/* base flange */}
      <ellipse cx="18" cy="22.4" rx="7.2" ry="2.5" fill={`url(#${id}-rim)`} />
      <ellipse cx="18" cy="21.9" rx="6.4" ry="1.8" fill="#ebd6a7" opacity="0.45" />

      {/* tapered neck */}
      <path d="M14.6 16.2 L15.5 21.8 Q18 23 20.5 21.8 L21.4 16.2 Z" fill={`url(#${id}-neck)`} />

      {/* domed gold head */}
      <circle cx="18" cy="11.5" r="8.4" fill={`url(#${id}-head)`} />
      <circle
        cx="18"
        cy="11.5"
        r="8.1"
        fill="none"
        stroke="#fff6df"
        strokeOpacity="0.4"
        strokeWidth="0.6"
      />
      {/* specular glint */}
      <ellipse
        cx="15.1"
        cy="8.4"
        rx="2.4"
        ry="1.4"
        transform="rotate(-28 15.1 8.4)"
        fill="#fffaf0"
        opacity="0.72"
      />
    </svg>
  );
}

export function Promises() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top 65%", once: true };
        // string draws across, then each photo drops onto its pin
        const path = root.current!.querySelector<SVGPathElement>(".pb-string");
        if (path) {
          const len = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", scrollTrigger: st },
          );
        }
        gsap.from(".pb-photo", {
          y: -70,
          rotation: (i: number) => (i % 2 ? 10 : -10),
          opacity: 0,
          duration: 1.3,
          ease: "back.out(1.4)",
          stagger: 0.16,
          delay: 0.3,
          scrollTrigger: st,
        });
        gsap.from(".pb-copy", {
          y: 24,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.16,
          delay: 0.8,
          scrollTrigger: st,
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="expect"
      ref={root}
      className="relative scroll-mt-0 overflow-hidden bg-[linear-gradient(180deg,#f6f0e7_0%,#ece0ea_45%,#e8dbe7_70%,#f3ece9_100%)] py-14 md:py-20"
    >
      {/* soft gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[60rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.18),rgb(61_34_69/0.06)_60%,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="eyebrow">
            What you can expect
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
          >
            Simple, <em className="text-gold-deep">honest</em> and unhurried
          </h2>
          {/* fine gold scalloped border */}
          <div
            data-reveal
            aria-hidden="true"
            className="mx-auto mt-8 h-3 w-64 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2212%22%3E%3Cpath%20d=%22M0%202a8%208%200%200%200%2016%200%22%20fill=%22none%22%20stroke=%22%23a8823f%22%20stroke-opacity=%220.7%22/%3E%3C/svg%3E')] bg-[length:16px_12px] bg-repeat-x"
          />
        </div>

        <div className="relative mt-20 md:mt-24">
          {/* the string the photos hang from (large screens) */}
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 hidden h-64 w-full lg:block"
          >
            <path
              className="pb-string"
              d="M-10 40 C 90 20, 160 30, 150 30 S 330 150, 450 140 S 640 60, 750 55 S 980 200, 1060 175 S 1180 130, 1215 140"
              fill="none"
              stroke="#a8823f"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ul className="relative grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
            {promises.map((p, i) => {
              const Cta = p.external ? "a" : Link;
              return (
                <li key={p.title} className={`flex flex-col items-center text-center ${p.drop}`}>
                  {/* polaroid */}
                  <div
                    className="pb-photo group/photo relative w-full max-w-[17rem]"
                    style={{ rotate: `${p.tilt}deg` }}
                  >
                    <div
                      className="ease-lux relative bg-[#fdfaf5] p-3 pb-12 shadow-[0_24px_40px_-22px_rgb(44_21_50/0.45),0_2px_6px_rgb(22_17_14/0.08)] transition-[translate,rotate,box-shadow] duration-700 will-change-transform group-hover/photo:-translate-y-2 group-hover/photo:-rotate-[var(--untilt)] group-hover/photo:shadow-[0_40px_60px_-28px_rgb(44_21_50/0.5)]"
                      style={{ ["--untilt" as string]: `${p.tilt}deg` }}
                    >
                      <Pin id={`pin-${i}`} />
                      <div className="bg-sand relative aspect-square overflow-hidden">
                        <Image
                          src={p.photo}
                          alt={p.alt}
                          width={PHOTO.width}
                          height={PHOTO.height}
                          sizes="17rem"
                          className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.1s] will-change-transform group-hover/photo:scale-[1.06]"
                        />
                      </div>
                      <p className="font-display text-ink/60 absolute inset-x-0 bottom-3 text-center text-lg italic">
                        {p.caption}
                      </p>
                    </div>
                  </div>

                  {/* copy */}
                  <div className="pb-copy mt-10 flex max-w-[17rem] flex-col items-center">
                    <span className="font-display text-gold-deep text-sm italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-1 text-[1.85rem] leading-tight">{p.title}</h3>
                    <p className="text-ink/65 mt-3 text-[0.95rem] leading-relaxed">{p.body}</p>
                    <Cta
                      href={p.href}
                      {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group bg-plum text-ivory hover:bg-gold mt-6 inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm transition-colors duration-300"
                    >
                      {p.cta}
                      <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </Cta>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Full-bleed quote ───────────────────────── */

export function AboutQuote() {
  return (
    <section className="bg-plum text-ivory relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero/festive-gold.jpg"
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          sizes="100vw"
          data-parallax="0.2"
          className="absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover object-[50%_40%]"
        />
        <span aria-hidden="true" className="bg-plum/75 absolute inset-0" />
      </div>
      <figure className="relative mx-auto max-w-4xl px-5 py-32 text-center md:px-10 md:py-44">
        <span
          aria-hidden="true"
          className="font-display text-gold-soft block text-7xl leading-none"
        >
          “
        </span>
        <blockquote
          data-reveal
          className="font-display mt-2 text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.1] font-light"
        >
          Jewellery is chosen in a moment,{" "}
          <em className="text-gold-soft">and kept for a lifetime.</em>
        </blockquote>
        <figcaption
          data-reveal
          className="text-gold-soft/80 mt-8 text-[0.68rem] tracking-[0.32em] uppercase"
        >
          {site.name} · {site.byline}
        </figcaption>
      </figure>
    </section>
  );
}

/* ───────────────────────── Lookbook (masonry gallery) ───────────────────────── */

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

export function Lookbook() {
  const pieces = looks
    .map((l) => ({ ...l, p: products.find((x) => x.code === l.code)! }))
    .filter((l) => l.p != null);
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
                  // one size for every position, so a slide is never re-downloaded when it moves
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 21rem, 70vw"
                  className={`ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ${on ? "group-hover:scale-105" : ""} ${l.focus ?? ""}`}
                />
                {/* dims the side arches (cheaper to animate than a CSS filter) */}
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
                  // upright row: each step out is smaller and tucks slightly behind the last
                  // (positions are % of the centre width; bottoms stay aligned)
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

/* ───────────────────────── Closing invitation ───────────────────────── */

export function AboutInvite() {
  return (
    <section className="bg-sand/60 relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <div
          data-reveal
          className="bg-sand relative mx-auto hidden aspect-[3/4] w-56 overflow-hidden rounded-t-full lg:block"
        >
          <Image
            src={img("HNS550")}
            alt="Model wearing a 14K rose-gold necklace"
            width={PHOTO.width}
            height={PHOTO.height}
            sizes="14rem"
            className="size-full object-cover"
          />
        </div>

        <div className="mx-auto max-w-xl text-center">
          <p data-reveal className="eyebrow">
            Come and see
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
          >
            Find the piece <em className="text-gold-deep">that&apos;s yours</em>
          </h2>
          <p data-reveal className="text-ink/65 mx-auto mt-5 max-w-md">
            Browse the collection by code, then visit us to try your favourites on.
          </p>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="group bg-plum text-ivory hover:bg-gold inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Explore products
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="border-plum/30 hover:border-plum hover:bg-plum hover:text-ivory inline-flex items-center gap-2 border px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div
          data-reveal
          className="bg-sand relative mx-auto hidden aspect-[3/4] w-56 overflow-hidden rounded-t-full lg:block lg:translate-y-12"
        >
          <Image
            src={img("DSET1828")}
            alt="Model wearing a 22K yellow-gold necklace"
            width={PHOTO.width}
            height={PHOTO.height}
            sizes="14rem"
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
