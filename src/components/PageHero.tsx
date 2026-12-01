"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";

type Photo = { src: string; alt: string; focus?: string };

type Props = {
  /** Breadcrumb label for this page. */
  crumb: string;
  eyebrow: string;
  /** Second line is set in italic gold. */
  title: [string, string];
  sub: string;
  actions?: ReactNode;
  /** Arch-framed photo on the right… */
  image?: Photo;
  /** …with an optional round inset overlapping its corner. */
  inset?: Photo;
  /** Small caption chip pinned to the arch. */
  note?: ReactNode;
  /** Or any custom content in place of the photo (elements with .ph-tile animate in). */
  aside?: ReactNode;
};

/**
 * Plum opening band shared by the inner pages (About, Products, Contact).
 * Dark like the home hero so the fixed header starts in its light state.
 */
export default function PageHero({
  crumb,
  eyebrow,
  title,
  sub,
  actions,
  image,
  inset,
  note,
  aside,
}: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const has = (s: string) => el.querySelector(s) != null;
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        if (has(".ph-photo")) {
          tl.fromTo(
            ".ph-photo",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" },
            0,
          ).from(".ph-photo img", { scale: 1.25, duration: 2.4 }, 0);
        }
        if (has(".ph-ring")) tl.from(".ph-ring", { opacity: 0, scale: 0.92, duration: 1.8 }, 0.5);
        if (has(".ph-inset"))
          tl.from(".ph-inset", { scale: 0.5, opacity: 0, duration: 1.3, ease: "back.out(1.6)" }, 1);
        if (has(".ph-tile"))
          tl.from(".ph-tile", { y: 60, opacity: 0, duration: 1.4, stagger: 0.12 }, 0.3);
        tl.from(".ph-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.2).from(
          ".ph-fade",
          { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 },
          0.4,
        );

        // the photo drifts slightly as the hero scrolls away
        if (has(".ph-drift")) {
          gsap.to(".ph-drift", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          });
        }
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="bg-plum text-ivory relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      {/* soft gold glow + concentric rings behind the photo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 right-[-12rem] size-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.16),transparent)]" />
        <div className="border-gold-soft/10 absolute top-1/2 right-[-6rem] size-[40rem] -translate-y-1/2 rounded-full border" />
        <div className="border-gold-soft/[0.06] absolute top-1/2 right-[-14rem] size-[56rem] -translate-y-1/2 rounded-full border" />
      </div>

      <div
        data-hero
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10"
      >
        {/* Copy */}
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb" className="ph-fade">
            <ol className="text-ivory/55 flex items-center gap-2 text-[0.66rem] tracking-[0.28em] uppercase">
              <li>
                <Link href="/" className="hover:text-ivory transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-gold-soft">
                {crumb}
              </li>
            </ol>
          </nav>

          <p className="ph-fade text-gold-soft mt-10 flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
            <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="font-display mt-5 text-[clamp(2.9rem,6.4vw,6rem)] leading-[0.94] font-light tracking-[-0.01em]">
            <span className="ph-line -mb-[0.14em] block overflow-hidden pb-[0.2em]">
              <span className="block">{title[0]}</span>
            </span>
            <span className="ph-line -mb-[0.14em] block overflow-hidden pb-[0.2em]">
              <span className="text-gold-soft block italic">{title[1]}</span>
            </span>
          </h1>
          <p className="ph-fade text-ivory/75 mt-6 max-w-md text-[1.02rem] leading-relaxed">
            {sub}
          </p>
          {actions && (
            <div className="ph-fade mt-9 flex flex-wrap items-center gap-3">{actions}</div>
          )}
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-5 lg:col-start-8">
          {aside ??
            (image && (
              <div className="relative mx-auto w-[min(74vw,23rem)]">
                <div
                  aria-hidden="true"
                  className="ph-ring border-gold-soft/45 absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border"
                />
                <div className="ph-photo bg-plum-soft relative aspect-[3/4] overflow-hidden rounded-t-full">
                  <div className="ph-drift absolute inset-x-0 -top-[6%] h-[112%]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      priority
                      sizes="(min-width: 1024px) 23rem, 74vw"
                      className={`size-full object-cover ${image.focus ?? ""}`}
                    />
                  </div>
                </div>
                {inset && (
                  <div className="ph-inset border-plum bg-plum-soft absolute -bottom-8 -left-6 aspect-square w-[40%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-15px_rgb(0_0_0/0.6)] md:-left-12">
                    <Image
                      src={inset.src}
                      alt={inset.alt}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="10rem"
                      className={`size-full object-cover ${inset.focus ?? ""}`}
                    />
                  </div>
                )}
                {note && (
                  <div className="ph-fade bg-ivory text-ink absolute top-12 -right-3 px-4 py-3 shadow-xl md:-right-10">
                    {note}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="via-gold-soft/50 absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent to-transparent"
      />
    </section>
  );
}
