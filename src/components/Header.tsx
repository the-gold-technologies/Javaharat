"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, nav, whatsappLink, enquiryText } from "@/data/site";
import { PHOTO, productsHref, type CategoryId } from "@/data/products";
import { useCatalog } from "./CatalogProvider";
import { ArrowIcon, WhatsAppIcon } from "./icons";

const Chevron = ({ open, className = "" }: { open: boolean; className?: string }) => (
  <svg
    viewBox="0 0 12 12"
    aria-hidden="true"
    className={`ease-lux transition-transform duration-500 ${open ? "rotate-180" : ""} ${className}`}
  >
    <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const { products, collections } = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false); // desktop Products dropdown
  const [mobileCols, setMobileCols] = useState(false); // mobile Products sub-list
  const closeTimer = useRef<number | null>(null);

  /** On Home the catalogue is on the page itself, so collection links scroll to it (as before). */
  const onHome = pathname === "/";
  const ColLink = onHome ? "a" : Link;
  const colHref = (id?: CategoryId) => (onHome ? "#catalogue" : productsHref(id));

  /** Home-section links ("/#faq"): on Home a plain anchor so the page scrolls smoothly to it. */
  const linkFor = (href: string) =>
    onHome && href.startsWith("/#")
      ? { El: "a" as const, to: href.slice(1) }
      : { El: Link, to: href };

  // On Home, track which section is in view (a band across the middle of the screen)
  const [section, setSection] = useState<string | null>(null);
  useEffect(() => {
    if (!onHome) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(`/#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);
  const inNavSection = nav.some((l) => l.href === section);

  const isActive = (href: string) =>
    href.startsWith("/#")
      ? onHome && section === href
      : href === "/"
        ? onHome && !inNavSection
        : pathname.startsWith(href);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  // small delay so moving the pointer from the link to the panel doesn't close it
  const closeMegaSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 180);
  };
  const closeAll = () => {
    setOpen(false);
    setMega(false);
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

  // Close menus with Escape
  useEffect(() => {
    if (!open && !mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mega]);

  const solid = scrolled || open || mega;
  /** Every page opens on a dark hero: light text until the bar turns solid. */
  const light = !solid;

  const underline = (on: boolean) =>
    `bg-gold ease-lux absolute -bottom-1 left-0 h-px w-full transition-transform duration-500 ${
      on
        ? "origin-left scale-x-100"
        : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
    }`;
  const navText = (on: boolean) =>
    light
      ? on
        ? "text-ivory"
        : "text-ivory/75 hover:text-ivory"
      : on
        ? "text-ink"
        : "text-ink/65 hover:text-ink";

  return (
    <header
      className={`ease-lux fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,color] duration-500 ${
        hidden && !open && !mega ? "-translate-y-full" : "translate-y-0"
      } ${open || mega ? "bg-ivory shadow-[0_1px_0_rgb(22_17_14/0.08)]" : solid ? "bg-ivory/90 shadow-[0_1px_0_rgb(22_17_14/0.08)] backdrop-blur-md" : "bg-transparent"} ${light ? "text-ivory" : "text-ink"}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="block shrink-0 justify-self-start"
          aria-label={`${site.name} home`}
          onClick={closeAll}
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
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {nav.map((l) => {
            const on = isActive(l.href);
            const cls = `group relative py-1 text-[0.72rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300`;
            if (l.href !== "/products") {
              const { El, to } = linkFor(l.href);
              return (
                <El
                  key={l.href}
                  href={to}
                  aria-current={on ? (l.href.startsWith("/#") ? "location" : "page") : undefined}
                  onClick={closeAll}
                  className={`${cls} ${navText(on)}`}
                >
                  {l.label}
                  <span className={underline(on)} />
                </El>
              );
            }
            return (
              <div
                key={l.href}
                className="flex items-center gap-1.5"
                onMouseEnter={openMega}
                onMouseLeave={closeMegaSoon}
              >
                <Link
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  onClick={closeAll}
                  className={`${cls} ${navText(on || mega)}`}
                >
                  {l.label}
                  <span className={underline(on || mega)} />
                </Link>
                <button
                  type="button"
                  aria-expanded={mega}
                  aria-controls="collections-menu"
                  aria-label="Show collections"
                  onClick={() => (mega ? setMega(false) : openMega())}
                  className={`grid size-5 cursor-pointer place-items-center ${navText(on || mega)}`}
                >
                  <Chevron open={mega} className="size-2.5" />
                </button>

                {/* Collections dropdown (full width, anchored to the fixed header) */}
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
                      <p className="eyebrow">Our collections</p>
                      <ColLink
                        href={colHref()}
                        data-filter="all"
                        onClick={closeAll}
                        className="group/all text-ink/70 hover:text-ink inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase transition-colors"
                      >
                        View all {products.length} pieces
                        <ArrowIcon className="ease-lux size-3.5 transition-transform duration-500 group-hover/all:translate-x-1" />
                      </ColLink>
                    </div>

                    <ul className="mt-5 grid grid-cols-3 gap-5">
                      {[...collections]
                        .filter((c) => c.count > 0)
                        .sort((a, b) => {
                          const aStar = products.some((p) => p.category === a.id && p.menuFeatured)
                            ? 0
                            : 1;
                          const bStar = products.some((p) => p.category === b.id && p.menuFeatured)
                            ? 0
                            : 1;
                          return aStar - bStar;
                        })
                        .slice(0, 3)
                        .map((c, i) => (
                          <li
                            key={c.id}
                            className="ease-lux transition-[opacity,transform] duration-700"
                            style={{
                              transitionDelay: mega ? `${60 + i * 70}ms` : "0ms",
                              opacity: mega ? 1 : 0,
                              transform: mega ? "none" : "translateY(10px)",
                            }}
                          >
                            <ColLink
                              href={colHref(c.id)}
                              data-filter={c.id}
                              onClick={closeAll}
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
                            </ColLink>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 justify-self-end">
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
          <ul className="px-5 pb-6 md:px-10">
            {nav.map((l, i) => {
              const on = isActive(l.href);
              const { El, to } = linkFor(l.href);
              const num = (
                <span className="text-ink/40 w-6 text-xs italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
              );
              return (
                <li key={l.href}>
                  <div className="border-ink/10 flex items-center border-b">
                    <El
                      href={to}
                      aria-current={
                        on ? (l.href.startsWith("/#") ? "location" : "page") : undefined
                      }
                      onClick={closeAll}
                      className={`font-display flex flex-1 items-baseline gap-4 py-3 text-2xl ${on ? "text-gold-deep" : ""}`}
                    >
                      {num}
                      {l.label}
                    </El>
                    {l.href === "/products" && (
                      <button
                        type="button"
                        aria-expanded={mobileCols}
                        aria-label="Show collections"
                        onClick={() => setMobileCols((v) => !v)}
                        className="grid size-10 place-items-center"
                      >
                        <Chevron open={mobileCols} className="size-3" />
                      </button>
                    )}
                  </div>
                  {l.href === "/products" && (
                    <div
                      className={`ease-lux grid transition-[grid-template-rows] duration-500 ${mobileCols ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <ul className="min-h-0 overflow-hidden">
                        {collections.map((c) => (
                          <li key={c.id}>
                            <ColLink
                              href={colHref(c.id)}
                              data-filter={c.id}
                              onClick={closeAll}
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
                            </ColLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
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
