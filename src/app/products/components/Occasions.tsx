"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PHOTO } from "@/data/products";
import { site, whatsappLink } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { codesMessage } from "./shared";
import { useCatalog } from "@/components/CatalogProvider";

const occasions = [
  {
    id: "evening",
    label: "Evenings out",
    title: "Fine & understated",
    body: "Slim rose-gold lines with a single coloured drop — light enough for a dinner, a party or a black dress.",
    lead: "HNS597",
    codes: ["HNS597", "ONS52", "HNS550", "ALR619"],
  },
  {
    id: "cocktail",
    label: "Cocktail & sangeet",
    title: "Colour that catches light",
    body: "Ruby-red centres and statement rings in 14K rose gold, made for the nights before the wedding.",
    lead: "H-NS355",
    codes: ["H-NS355", "HNS588", "H-NS305", "H-LR3445"],
  },
  {
    id: "wedding",
    label: "Wedding & festive",
    title: "Heritage 22K gold",
    body: "Collars, chokers and layered necklaces in deep yellow gold — for the bride, and for every family occasion after.",
    lead: "DSET233",
    codes: ["DSET233", "SRCH2688", "DSET1985", "DSET1828"],
  },
] as const;

export default function Occasions() {
  const { byCode } = useCatalog();
  const [active, setActive] = useState(0);
  // hover intent: sweeping the pointer across panels doesn't open each one on the way
  const timer = useRef<number | undefined>(undefined);
  const hover = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(i), 90);
  };

  return (
    <section
      id="occasions"
      className="bg-ivory relative scroll-mt-16 overflow-hidden py-14 md:py-20"
    >
      <div className="mx-auto max-w-[84rem] px-5 md:px-8">
        {/* Header: title left, primary CTA right */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow">
              Shop by occasion
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
            >
              Dressed for <em className="text-gold-deep">the moment</em>
            </h2>
          </div>
          <div data-reveal className="lg:col-span-5 lg:pb-2">
            <p className="text-ink/65 max-w-sm">
              Tell us what you&apos;re dressing for and we&apos;ll send the pieces that suit it —
              with prices, on WhatsApp.
            </p>
            <a
              href={whatsappLink(
                `Hello ${site.name}, I'm looking for jewellery for (occasion). Could you suggest some pieces?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-plum mt-4 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-medium"
            >
              Tell us your occasion
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Panels: expand on hover/focus on large screens, stacked cards on small */}
        <ul className="mt-10 flex flex-col gap-3 lg:h-[38rem] lg:flex-row">
          {occasions.map((o, i) => {
            const lead = byCode(o.lead);
            const on = i === active;
            return (
              <li
                key={o.id}
                data-reveal
                onMouseEnter={() => hover(i)}
                onMouseLeave={() => window.clearTimeout(timer.current)}
                onFocus={() => setActive(i)}
                className={`group/panel bg-plum text-ivory relative min-h-[34rem] overflow-hidden transition-[flex-grow] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] lg:min-h-0 ${
                  on ? "lg:flex-[2.8]" : "lg:flex-1"
                }`}
              >
                <div
                  className={`absolute inset-0 transition-[left,translate] duration-900 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-[left,translate] lg:inset-auto lg:top-0 lg:h-full lg:w-104 ${
                    on ? "lg:left-full lg:-translate-x-full" : "lg:left-1/2 lg:-translate-x-1/2"
                  }`}
                >
                  <Image
                    src={lead.image}
                    alt={`${lead.name} ${lead.code}, ${lead.metal}`}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="(min-width: 1024px) 26rem, 100vw"
                    className={`ease-lux size-full object-cover object-[50%_40%] transition-transform duration-[1.6s] will-change-transform ${
                      on ? "lg:scale-100" : "lg:scale-[1.08]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`from-plum via-plum/70 absolute inset-y-0 left-0 hidden w-2/3 bg-linear-to-r via-35% to-transparent transition-opacity duration-700 lg:block ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 -left-24 hidden size-120 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.12),transparent)] transition-opacity duration-700 lg:block ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />

                <span
                  aria-hidden="true"
                  className={`from-plum via-plum/50 absolute inset-0 bg-linear-to-t from-15% via-45% to-transparent to-75% transition-opacity duration-700 ${
                    on ? "lg:opacity-0" : "lg:opacity-90"
                  }`}
                />

                <div
                  aria-hidden={on}
                  className={`absolute inset-x-0 bottom-0 hidden p-6 transition-[opacity,translate] lg:block ${
                    on
                      ? "translate-y-3 opacity-0 duration-200"
                      : "translate-y-0 opacity-100 delay-300 duration-500"
                  }`}
                >
                  <span className="font-display text-gold-soft text-3xl italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-[0.65rem] tracking-[0.28em] uppercase">{o.label}</p>
                </div>

                <div
                  className={`ease-lux relative flex h-full flex-col justify-end p-6 transition-[opacity,translate] [text-shadow:0_1px_18px_rgb(44_21_50/0.55)] md:p-8 lg:w-[52%] lg:min-w-[20rem] lg:justify-center lg:pr-0 ${
                    on
                      ? "lg:translate-x-0 lg:opacity-100 lg:delay-350 lg:duration-700"
                      : "lg:pointer-events-none lg:-translate-x-4 lg:opacity-0 lg:duration-200"
                  }`}
                >
                  <p className="text-gold-soft flex items-center gap-3 text-[0.65rem] tracking-[0.28em] uppercase">
                    <span className="font-display text-2xl tracking-normal normal-case italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {o.label}
                  </p>
                  <h3 className="font-display mt-3 text-4xl leading-tight font-light md:text-5xl lg:text-[2.6rem]">
                    {o.title}
                  </h3>
                  <p className="text-ivory/75 mt-3 max-w-md text-sm leading-relaxed md:text-base">
                    {o.body}
                  </p>

                  <ul className="mt-6 flex items-center">
                    {o.codes.map((c, k) => {
                      const p = byCode(c);
                      return (
                        <li key={c} className={k ? "-ml-3" : ""}>
                          <a
                            href="#catalogue"
                            data-filter={p.category}
                            title={`${p.name} · ${p.code}`}
                            aria-label={`${p.name} ${p.code} — show in catalogue`}
                            className="border-plum hover:border-gold-soft relative block size-14 overflow-hidden rounded-full border-2 transition-[border-color,translate] duration-300 hover:-translate-y-1 md:size-16"
                          >
                            <Image
                              src={p.image}
                              alt=""
                              width={PHOTO.width}
                              height={PHOTO.height}
                              sizes="4rem"
                              className="size-full object-cover object-[50%_40%]"
                            />
                          </a>
                        </li>
                      );
                    })}
                    <li className="text-ivory/60 ml-4 text-xs tracking-[0.15em] whitespace-nowrap uppercase">
                      {o.codes.length} pieces
                    </li>
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(
                        codesMessage(
                          [...o.codes],
                          `I'm looking for something for ${o.label.toLowerCase()}. I liked:`,
                          byCode,
                        ),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gold-soft text-ink hover:bg-ivory inline-flex items-center gap-2.5 px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300"
                    >
                      <WhatsAppIcon className="size-4" />
                      Get prices
                    </a>
                    <a
                      href="#catalogue"
                      data-filter={lead.category}
                      className="group border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2.5 border px-5 py-3.5 text-[0.68rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300"
                    >
                      View pieces
                      <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
