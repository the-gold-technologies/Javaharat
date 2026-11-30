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
    const ioTop = new IntersectionObserver(
      ([e]) => e.isIntersecting && setCurrent(null),
      { rootMargin: "-45% 0px -50% 0px" },
    );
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
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,color] duration-500 ease-lux ${
        hidden && !open && !mega ? "-translate-y-full" : "translate-y-0"
      } ${open || mega ? "bg-ivory shadow-[0_1px_0_rgb(22_17_14/0.08)]" : solid ? "bg-ivory/90 shadow-[0_1px_0_rgb(22_17_14/0.08)] backdrop-blur-md" : "bg-transparent"} ${light ? "text-ivory" : "text-ink"}`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a
          href="#top"
          className="flex shrink-0 flex-col items-start gap-1"
          aria-label={`${site.name} home`}
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-3xl leading-none font-medium tracking-wide">
            {site.name}
          </span>
          <span
            className={`text-[0.62rem] leading-none tracking-[0.3em] uppercase ${light ? "text-gold-soft" : "text-gold-deep"}`}
          >
            {site.tagline}
          </span>
        </a>

        <nav
          aria-label="Main"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {links.map((l) => {
            const on = current === l.href;
            if (l.href === "#collections") {
              return (
                <div
                  key={l.href}
                  onMouseEnter={openMega}
                  onMouseLeave={closeMegaSoon}
                >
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
                      className={`size-2.5 transition-transform duration-500 ease-lux ${mega ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M2 4.5 6 8l4-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px w-full bg-gold transition-transform duration-500 ease-lux ${
                        on || mega
                          ? "origin-left scale-x-100"
                          : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {/* Collections dropdown (full width, anchored to the fixed header): list + one arched preview */}
                  <div
                    id="collections-menu"
                    className={`absolute inset-x-0 top-full border-t border-ink/8 bg-ivory text-ink shadow-[0_30px_60px_-30px_rgb(22_17_14/0.35)] transition-[opacity,transform,visibility] duration-500 ease-lux ${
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
                          className="group/all inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] text-ink/70 uppercase transition-colors hover:text-ink"
                        >
                          View all {products.length} pieces
                          <ArrowIcon className="size-3.5 transition-transform duration-500 ease-lux group-hover/all:translate-x-1" />
                        </a>
                      </div>

                      <ul className="mt-5 grid grid-cols-3 gap-5">
                        {collections.map((c, i) => (
                          <li
                            key={c.id}
                            className="transition-[opacity,transform] duration-700 ease-lux"
                            style={{
                              transitionDelay: mega
                                ? `${60 + i * 70}ms`
                                : "0ms",
                              opacity: mega ? 1 : 0,
                              transform: mega ? "none" : "translateY(10px)",
                            }}
                          >
                            <a
                              href="#catalogue"
                              data-filter={c.id}
                              onClick={() => setMega(false)}
                              className="group/tile relative block aspect-[5/4] overflow-hidden bg-sand"
                            >
                              <Image
                                src={c.cover}
                                alt=""
                                width={PHOTO.width}
                                height={PHOTO.height}
                                sizes="26rem"
                                className="absolute inset-0 size-full object-cover object-[50%_58%] transition-transform duration-[1.2s] ease-lux group-hover/tile:scale-105"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent"
                              />
                              <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-ivory">
                                <span>
                                  <span className="block font-display text-[1.7rem] leading-tight">
                                    {c.name}
                                  </span>
                                  <span className="mt-0.5 block text-[0.64rem] tracking-[0.22em] text-gold-soft uppercase">
                                    {c.count} pieces · {c.metal}
                                  </span>
                                </span>
                                <ArrowIcon className="mb-1 size-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-500 ease-lux group-hover/tile:translate-x-0 group-hover/tile:opacity-100" />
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
                  className={`absolute -bottom-0.5 left-0 h-px w-full bg-gold transition-transform duration-500 ease-lux ${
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
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-lux lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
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
                    className="flex w-full items-baseline gap-4 border-b border-ink/10 py-3 text-left font-display text-2xl"
                  >
                    <span className="w-6 text-xs text-ink/40 italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`ml-auto size-3 self-center transition-transform duration-500 ease-lux ${mobileCols ? "rotate-180" : ""}`}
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
                    className={`grid transition-[grid-template-rows] duration-500 ease-lux ${mobileCols ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <ul className="min-h-0 overflow-hidden">
                      {collections.map((c) => (
                        <li key={c.id}>
                          <a
                            href="#catalogue"
                            data-filter={c.id}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-4 border-b border-ink/10 py-3 pl-10"
                          >
                            <span className="relative size-12 shrink-0 overflow-hidden rounded-t-full bg-sand">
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
                              <span className="block font-display text-xl leading-tight">
                                {c.name}
                              </span>
                              <span className="block text-xs text-ink/55">
                                {c.count} pieces · {c.metal}
                              </span>
                            </span>
                            <ArrowIcon className="size-4 text-ink/50" />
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
                    className={`flex items-baseline gap-4 border-b border-ink/10 py-3 font-display text-2xl ${current === l.href ? "text-gold-deep" : ""}`}
                  >
                    <span className="w-6 text-xs text-ink/40 italic">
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
              className="flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm text-ivory"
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
