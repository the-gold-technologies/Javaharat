"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { useCatalog } from "@/components/CatalogProvider";
import { whatsappLink, enquiryText } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

/**
 * 22K gold necklaces. On large screens the section pins and the row scrolls
 * horizontally with the page; on small screens it is a native swipe row.
 */
export default function GoldShowcase() {
  const gold = useCatalog().products.filter((p) => p.category === "gold-necklaces");
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Each card's image drifts against the scroll direction
        gsap.utils.toArray<HTMLElement>(".gold-card img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".gold-card"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        gsap.to(".gold-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      id="gold"
      ref={section}
      className="bg-plum text-ivory relative overflow-hidden lg:h-dvh"
    >
      <div
        ref={track}
        className="flex h-full snap-x snap-mandatory [scrollbar-width:none] items-center gap-6 overflow-x-auto px-5 py-24 md:gap-10 md:px-10 lg:snap-none lg:overflow-visible lg:py-0"
      >
        <div className="w-[80vw] shrink-0 snap-start sm:w-[60vw] lg:w-[34vw] lg:pr-8">
          <p className="eyebrow text-gold-soft">22K Yellow Gold</p>
          <h2 className="font-display mt-5 text-5xl leading-[0.95] font-light md:text-7xl">
            The heritage <em className="text-gold-soft">edit</em>
          </h2>
          <p className="text-ivory/65 mt-6 max-w-sm">
            Five necklaces in 22K yellow gold, made for weddings, festivals and the family occasions
            that call for something to pass down.
          </p>
          <p className="text-ivory/50 mt-10 hidden items-center gap-3 text-xs tracking-[0.3em] uppercase lg:flex">
            Scroll <span className="bg-ivory/30 h-px w-16" />
          </p>
          <p className="text-ivory/50 mt-10 text-xs tracking-[0.3em] uppercase lg:hidden">
            Swipe →
          </p>
        </div>

        {gold.map((p, i) => (
          <article
            key={p.code}
            className={`gold-card group w-[75vw] shrink-0 snap-start sm:w-[45vw] lg:w-[26vw] ${i % 2 ? "lg:translate-y-12" : "lg:-translate-y-8"}`}
          >
            <div className="bg-plum-soft relative aspect-[3/4] overflow-hidden">
              <Image
                src={p.image}
                alt={`${p.name} ${p.code} in ${p.metal}`}
                width={PHOTO.width}
                height={PHOTO.height}
                sizes="(min-width: 1024px) 26vw, 75vw"
                className="absolute top-0 left-[-8%] h-full w-[116%] max-w-none object-cover"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-gold-soft text-[0.68rem] tracking-[0.3em] uppercase">{p.code}</p>
                <h3 className="font-display mt-1 text-2xl">{p.name}</h3>
                <p className="text-ivory/55 text-sm">{p.metal} · Price on Request</p>
              </div>
              <a
                href={whatsappLink(enquiryText(p.code, p.name))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${p.code} on WhatsApp`}
                className="border-ivory/25 hover:border-gold-soft hover:bg-gold-soft hover:text-ink grid size-11 shrink-0 place-items-center rounded-full border transition-colors"
              >
                <WhatsAppIcon className="size-4" />
              </a>
            </div>
          </article>
        ))}
        <div className="w-1 shrink-0 lg:w-[8vw]" aria-hidden="true" />
      </div>

      <div
        className="bg-ivory/15 absolute inset-x-10 bottom-10 hidden h-px lg:block"
        aria-hidden="true"
      >
        <div className="gold-progress bg-gold-soft h-full origin-left scale-x-0" />
      </div>
    </section>
  );
}
