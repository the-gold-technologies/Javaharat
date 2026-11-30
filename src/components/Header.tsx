"use client";

import { useEffect, useState } from "react";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { WhatsAppIcon } from "./icons";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#gold", label: "22K Gold" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#visit", label: "Visit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,box-shadow] duration-500 ease-lux ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${solid ? "bg-ivory/90 text-ink shadow-[0_1px_0_rgb(22_17_14/0.08)] backdrop-blur-md" : "bg-transparent text-ink"}`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-baseline gap-2" aria-label={`${site.name} home`}>
          <span className="font-display text-3xl font-medium tracking-wide">{site.name}</span>
          <span className="hidden text-[0.62rem] uppercase tracking-[0.3em] text-gold sm:inline">{site.tagline}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative text-sm tracking-wide">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-lux group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(enquiryText())}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-ivory sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            Enquire
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-lux md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col gap-1 px-5 pb-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-3 font-display text-2xl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
