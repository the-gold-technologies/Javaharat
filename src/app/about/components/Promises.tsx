"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon } from "@/components/icons";
import { img } from "./shared";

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
    title: "IGI-certified diamonds",
    body: "Each diamond piece is IGI-certified, verifying cut, colour, clarity, and carat weight.",
    photo: img("H-LR3445"),
    alt: "Hands wearing a rose-gold cocktail dual finger ring",
    caption: "IGI certified",
    cta: "See the collection",
    href: "/products",
    tilt: -6,
    drop: "lg:mt-0",
  },
  {
    title: "Direct from maker",
    body: "In-house manufacturing and direct stone sourcing (GJEPC member) for honest, direct pricing.",
    photo: img("HNS588"),
    alt: "Model wearing a 14K rose-gold necklace",
    caption: "Maker direct",
    cta: "Ask today's price",
    href: whatsappLink(enquiryText()),
    external: true,
    tilt: 3,
    drop: "lg:mt-28",
  },
  {
    title: "Honest & transparent",
    body: "Built on clarity and customer education — we guide you honestly on every stone and setting.",
    photo: img("DSET233"),
    alt: "Model wearing a 22K yellow-gold necklace",
    caption: "In clear view",
    cta: "Ask us anything",
    href: "/contact",
    tilt: -3,
    drop: "lg:mt-8",
  },
  {
    title: "Bespoke customisation",
    body: "Bespoke rings, necklaces, and bridal pieces crafted to match your personal style and budget.",
    photo: "/hero/choker.jpg",
    alt: "Model wearing a red-stone choker",
    caption: "Made for you",
    cta: "Plan a custom piece",
    href: whatsappLink(`Hello ${site.name}, I'd like to discuss a custom piece.`),
    external: true,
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

      <ellipse cx="19.5" cy="24.5" rx="9" ry="4.5" fill={`url(#${id}-shadow)`} />
      <ellipse cx="18" cy="24.2" rx="1.8" ry="0.85" fill="#2a211c" opacity="0.45" />

      <ellipse cx="18" cy="22.4" rx="7.2" ry="2.5" fill={`url(#${id}-rim)`} />
      <ellipse cx="18" cy="21.9" rx="6.4" ry="1.8" fill="#ebd6a7" opacity="0.45" />

      <path d="M14.6 16.2 L15.5 21.8 Q18 23 20.5 21.8 L21.4 16.2 Z" fill={`url(#${id}-neck)`} />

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

export default function Promises() {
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[60rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.18),rgb(61_34_69/0.06)_60%,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="eyebrow">
            Why choose {site.name}
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
          >
            The {site.name} <em className="text-gold-deep">promise</em>
          </h2>
          <div
            data-reveal
            aria-hidden="true"
            className="mx-auto mt-8 h-3 w-64 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2212%22%3E%3Cpath%20d=%22M0%202a8%208%200%200%200%2016%200%22%20fill=%22none%22%20stroke=%22%23a8823f%22%20stroke-opacity=%220.7%22/%3E%3C/svg%3E')] bg-[length:16px_12px] bg-repeat-x"
          />
        </div>

        <div className="relative mt-20 md:mt-24">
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

                  <div className="pb-copy mt-10 flex max-w-[17rem] flex-col items-center">
                    <span className="font-display text-gold-deep text-sm italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-1 text-[1.55rem] leading-tight whitespace-nowrap">
                      {p.title}
                    </h3>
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
