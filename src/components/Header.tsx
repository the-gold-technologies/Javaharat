"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { categories, products, PHOTO } from "@/data/products";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const collections = categories.map((c) => ({
  ...c,
  count: products.filter((p) => p.category === c.id).length,
  metal: products.find((p) => p.category === c.id)?.metal ?? "",
}));

/** In page order. Each href must match a section id. */
const links = [
  { href: "#gold", label: "22K Gold" },
  { href: "#guide", label: "Gold Guide" },
  { href: "#collections", label: "Collections" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#care", label: "Care" },
  { href: "#visit", label: "Visit" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [mega, setMega] = useState(false); // desktop Collections dropdown
  const [mobileCols, setMobileCols] = useState(false); // mobile Collections sub-list
  const closeTimer = useRef<number | null>(null);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  // small delay so moving the pointer from the button to the panel doesn't close it
  const closeMegaSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 180);
  };

  // Solid background once scrolled; hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      if (Math.abs(y - last) > 4) setMega(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (a band across the middle of the screen)
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el != null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    // clear the highlight while in the hero
    const top = document.getElementById("top");
    const ioTop = new IntersectionObserver(([e]) => e.isIntersecting && setCurrent(null), {
      rootMargin: "-45% 0px -50% 0px",
    });
    if (top) ioTop.observe(top);
    return () => {
      io.disconnect();
      ioTop.disconnect();
    };
  }, []);

  // Close menus with Escape
  useEffect(() => {
    if (!open && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMega(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mega]);

  const solid = scrolled || open || mega;
  /** Over the full-bleed hero photo: light text until the bar turns solid. */
  const light = !solid;

  return (
    <header
      className={`ease-lux fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,color] duration-500 ${
        hidden && !open && !mega ? "-translate-y-full" : "translate-y-0"
      } ${open || mega ? "bg-ivory shadow-[0_1px_0_rgb(22_17_14/0.08)]" : solid ? "bg-ivory/90 shadow-[0_1px_0_rgb(22_17_14/0.08)] backdrop-blur-md" : "bg-transparent"} ${light ? "text-ivory" : "text-ink"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 md:px-10">
        <a
          href="#top"
          className="block shrink-0"
          aria-label={`${site.name} home`}
          onClick={() => setOpen(false)}
        >
          {/* The client's final logo; next/image serves a resized copy. */}
          <Image
            // encodeURIComponent per segment: encodeURI leaves "&" (in "B&W") raw,
            // which the image optimizer reads as a query separator → 404
            src={`/${encodeURIComponent("Javaharat Final Logo Files")}/${encodeURIComponent(
              light ? "Javaharat Logo.png" : "Javaharaat final logo B&W.png",
            )}`}
            alt={`${site.name} — ${site.byline}`}
            width={5024}
            height={5134}
            priority
            className={`h-[70px] w-auto ${light ? "drop-shadow-[0_1px_6px_rgb(0_0_0/0.45)]" : ""}`}
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => {
            const on = current === l.href;
            if (l.href === "#collections") {
              return (
                <div key={l.href} onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
                  <button
                    type="button"
                    aria-expanded={mega}
                    aria-controls="collections-menu"
                    onClick={() => (mega ? setMega(false) : openMega())}
                    className={`group relative flex cursor-pointer items-center gap-1.5 py-1 text-[0.82rem] tracking-wide transition-colors duration-300 ${
                      light
                        ? "text-ivory/75 hover:text-ivory"
                        : on || mega
                          ? "text-ink"
                          : "text-ink/65 hover:text-ink"
                    }`}
                  >
                    {l.label}
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`ease-lux size-2.5 transition-transform duration-500 ${mega ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M2 4.5 6 8l4-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                    <span
                      className={`bg-gold ease-lux absolute -bottom-0.5 left-0 h-px w-full transition-transform duration-500 ${
                        on || mega
                          ? "origin-left scale-x-100"
                          : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {/* Collections dropdown (full width, anchored to the fixed header): list + one arched preview */}
                  <div
                    id="collections-menu"
                    className={`border-ink/8 bg-ivory text-ink ease-lux absolute inset-x-0 top-full border-t shadow-[0_30px_60px_-30px_rgb(22_17_14/0.35)] transition-[opacity,transform,visibility] duration-500 ${
                      mega
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1.5 opacity-0"
                    }`}
                  >
                    <div className="mx-auto max-w-7xl px-10 pt-7 pb-9">
                      <div className="flex items-baseline justify-between">
                        <p className="eyebrow">Collections</p>
                        <a
                          href="#catalogue"
                          data-filter="all"
                          onClick={() => setMega(false)}
                          className="group/all text-ink/70 hover:text-ink inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase transition-colors"
                        >
                          View all {products.length} pieces
                          <ArrowIcon className="ease-lux size-3.5 transition-transform duration-500 group-hover/all:translate-x-1" />
                        </a>
                      </div>

                      <ul className="mt-5 grid grid-cols-3 gap-5">
                        {collections.map((c, i) => (
                          <li
                            key={c.id}
                            className="ease-lux transition-[opacity,transform] duration-700"
                            style={{
                              transitionDelay: mega ? `${60 + i * 70}ms` : "0ms",
                              opacity: mega ? 1 : 0,
                              transform: mega ? "none" : "translateY(10px)",
                            }}
                          >
                            <a
                              href="#catalogue"
                              data-filter={c.id}
                              onClick={() => setMega(false)}
                              className="group/tile bg-sand relative block aspect-[5/4] overflow-hidden"
                            >
                              <Image
                                src={c.cover}
                                alt=""
                                width={PHOTO.width}
                                height={PHOTO.height}
                                sizes="26rem"
                                className="ease-lux absolute inset-0 size-full object-cover object-[50%_58%] transition-transform duration-[1.2s] group-hover/tile:scale-105"
                              />
                              <span
                                aria-hidden="true"
                                className="from-plum via-plum/45 absolute inset-0 bg-linear-to-t via-35% to-transparent to-70%"
                              />
                              <span className="text-ivory absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                                <span>
                                  <span className="font-display block text-[1.7rem] leading-tight">
                                    {c.name}
                                  </span>
                                  <span className="text-gold-soft mt-0.5 block text-[0.64rem] tracking-[0.22em] uppercase">
                                    {c.count} pieces · {c.metal}
                                  </span>
                                </span>
                                <ArrowIcon className="ease-lux mb-1 size-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-500 group-hover/tile:translate-x-0 group-hover/tile:opacity-100" />
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={on ? "location" : undefined}
                className={`group relative py-1 text-[0.82rem] tracking-wide transition-colors duration-300 ${light ? (on ? "text-ivory" : "text-ivory/75 hover:text-ivory") : on ? "text-ink" : "text-ink/65 hover:text-ink"}`}
              >
                {l.label}
                <span
                  className={`bg-gold ease-lux absolute -bottom-0.5 left-0 h-px w-full transition-transform duration-500 ${
                    on
                      ? "origin-left scale-x-100"
                      : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappLink(enquiryText())}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors sm:inline-flex ${light ? "border-ivory/40 hover:border-ivory hover:bg-ivory hover:text-ink" : "border-ink/20 hover:border-ink hover:bg-ink hover:text-ivory"}`}
          >
            <WhatsAppIcon className="size-4" />
            Enquire
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`ease-lux grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <ul className="grid gap-x-8 px-5 pb-6 sm:grid-cols-2 md:px-10">
            {links.map((l, i) =>
              l.href === "#collections" ? (
                <li key={l.href} className="sm:col-span-2">
                  <button
                    type="button"
                    aria-expanded={mobileCols}
                    onClick={() => setMobileCols((v) => !v)}
                    className="border-ink/10 font-display flex w-full items-baseline gap-4 border-b py-3 text-left text-2xl"
                  >
                    <span className="text-ink/40 w-6 text-xs italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`ease-lux ml-auto size-3 self-center transition-transform duration-500 ${mobileCols ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M2 4.5 6 8l4-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </button>
                  <div
                    className={`ease-lux grid transition-[grid-template-rows] duration-500 ${mobileCols ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <ul className="min-h-0 overflow-hidden">
                      {collections.map((c) => (
                        <li key={c.id}>
                          <a
                            href="#catalogue"
                            data-filter={c.id}
                            onClick={() => setOpen(false)}
                            className="border-ink/10 flex items-center gap-4 border-b py-3 pl-10"
                          >
                            <span className="bg-sand relative size-12 shrink-0 overflow-hidden rounded-t-full">
                              <Image
                                src={c.cover}
                                alt=""
                                width={PHOTO.width}
                                height={PHOTO.height}
                                sizes="3rem"
                                className="size-full object-cover"
                              />
                            </span>
                            <span className="flex-1">
                              <span className="font-display block text-xl leading-tight">
                                {c.name}
                              </span>
                              <span className="text-ink/55 block text-xs">
                                {c.count} pieces · {c.metal}
                              </span>
                            </span>
                            <ArrowIcon className="text-ink/50 size-4" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`border-ink/10 font-display flex items-baseline gap-4 border-b py-3 text-2xl ${current === l.href ? "text-gold-deep" : ""}`}
                  >
                    <span className="text-ink/40 w-6 text-xs italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          <div className="px-5 pb-6 sm:hidden">
            <a
              href={whatsappLink(enquiryText())}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ink text-ivory flex items-center justify-center gap-2 rounded-full py-3.5 text-sm"
            >
              <WhatsAppIcon className="size-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
