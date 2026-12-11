"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";
import { codesMessage } from "./shared";
import { useCatalog } from "@/components/CatalogProvider";

const pairings = [
  {
    name: "Midnight blue",
    note: "A sapphire-blue cocktail ring echoes the blue drop of a fine rose-gold necklace.",
    codes: ["ONS52", "ALR619"],
  },
  {
    name: "Ruby & blush",
    note: "A red-centred necklace with the dual finger ring — one statement on the neck, one on the hand.",
    codes: ["H-NS355", "H-LR3445"],
  },
  {
    name: "Two golds",
    note: "A 22K collar with a rose-gold cocktail ring — warm yellow and soft blush, worn side by side.",
    codes: ["SRCH2688", "H-LR2364"],
  },
] as const;

export default function Pairings() {
  const { byCode } = useCatalog();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".pr-card").forEach((card) => {
          gsap.from(card.querySelectorAll(".pr-photo"), {
            y: 60,
            opacity: 0,
            rotation: (i: number) => (i ? 6 : -4),
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.15,
            scrollTrigger: { trigger: card, start: "top 80%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="pairings"
      className="bg-plum text-ivory relative scroll-mt-16 overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.13),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p
            data-reveal
            className="text-gold-soft text-[0.72rem] font-medium tracking-[0.32em] uppercase"
          >
            Worn together
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
          >
            One necklace, <em className="text-gold-soft">one ring</em>
          </h2>
          <p data-reveal className="text-ivory/65 mx-auto mt-5 max-w-md">
            Pairs we like from the collection. Enquire about both in a single message.
          </p>
        </div>

        <ul className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-3 lg:gap-10">
          {pairings.map((pair, i) => {
            const [neck, ring] = pair.codes.map(byCode);
            return (
              <li key={pair.name} className="pr-card flex flex-col items-center text-center">
                <div className="relative w-full max-w-[22rem]">
                  <div className="pr-photo bg-plum-soft ring-gold-soft/20 relative ml-0 aspect-[3/4] w-[72%] overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.7)] ring-1">
                    <Image
                      src={neck.image}
                      alt={`${neck.name} ${neck.code}`}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="(min-width: 1024px) 16rem, 60vw"
                      className="size-full object-cover object-[50%_40%]"
                    />
                  </div>
                  <div className="pr-photo border-plum bg-plum-soft absolute right-0 -bottom-8 aspect-square w-[46%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-15px_rgb(0_0_0/0.6)]">
                    <Image
                      src={ring.image}
                      alt={`${ring.name} ${ring.code}`}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="10rem"
                      className={`size-full object-cover ${ring.code === "ALR619" ? "object-[50%_78%]" : "object-[50%_60%]"}`}
                    />
                  </div>
                  <span className="font-display text-gold-soft absolute top-4 right-2 text-5xl font-light italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display mt-16 text-3xl">{pair.name}</h3>
                <p className="text-ivory/65 mt-3 max-w-xs text-sm leading-relaxed">{pair.note}</p>
                <p className="text-gold-soft mt-5 text-[0.65rem] tracking-[0.25em] uppercase">
                  {neck.code} <span className="text-ivory/40 mx-1">+</span> {ring.code}
                </p>
                <a
                  href={whatsappLink(
                    codesMessage(
                      [...pair.codes],
                      `I'd like to know about this pair (${pair.name}):`,
                      byCode,
                    ),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-ivory/30 hover:border-gold-soft hover:bg-gold-soft hover:text-ink mt-6 inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm transition-colors duration-300"
                >
                  <WhatsAppIcon className="size-4" />
                  Enquire about the pair
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
