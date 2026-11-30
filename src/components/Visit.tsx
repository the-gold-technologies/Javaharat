"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO, products, formatPrice } from "@/data/products";
import { site } from "@/data/site";
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

const steps = [
  ["Choose", "Note the code of the pieces you love."],
  ["Enquire", "Send it for price, weight and availability."],
  ["Try it on", "Visit the store and see it on you."],
];

const fan = [
  { code: "H-LR3445", alt: "Rose-gold cocktail dual finger ring", pos: "left" },
  { code: "H-NS355", alt: "Rose-gold necklace with red stones", pos: "right" },
  { code: "DSET233", alt: "22K yellow-gold necklace", pos: "center" },
] as const;

/** The centre photo's product — shown on the hanging price tag. */
const tagged = products.find((p) => p.code === "DSET233")!;

const tel = `tel:${site.phone.replace(/\s/g, "")}`;

export default function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, wide: "(min-width: 768px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        const d = wide ? 170 : 105;
        const end = {
          left: { x: -d, rotate: -8, y: 22 },
          right: { x: d, rotate: 8, y: 22 },
          center: { x: 0, rotate: 0, y: 0, scale: 1 },
        };

        if (!motion) {
          (Object.keys(end) as (keyof typeof end)[]).forEach((k) => gsap.set(`.fan-${k}`, end[k]));
          return;
        }

        // Cards start stacked and fan out as the section scrolls into view
        gsap
          .timeline({ scrollTrigger: { trigger: ".fan", start: "top 90%", end: "center 55%", scrub: 1 } })
          .fromTo(".fan-left", { x: 0, rotate: -2, y: 30 }, { ...end.left, ease: "power2.out" }, 0)
          .fromTo(".fan-right", { x: 0, rotate: 2, y: 30 }, { ...end.right, ease: "power2.out" }, 0)
          .fromTo(".fan-center", { y: 40, scale: 0.94 }, { ...end.center, ease: "power2.out" }, 0)
          .fromTo(".price-tag", { opacity: 0, y: -30, rotate: -25 }, { opacity: 1, y: 0, rotate: 0, ease: "back.out(2)" }, 0.35);

        // Gold line draws across the steps
        gsap.fromTo(
          ".steps-line",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 90%", end: "top 55%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  const info = [
    { icon: PinIcon, label: "Address", value: site.address, href: site.mapsUrl, cta: "Directions", external: true },
    { icon: ClockIcon, label: "Hours", value: site.hours },
    { icon: PhoneIcon, label: "Phone", value: site.phone, href: tel, cta: "Call" },
    { icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}`, cta: "Write" },
  ];

  return (
    <section id="visit" ref={root} className="relative scroll-mt-16 overflow-hidden border-t border-ink/10 bg-ivory pt-20 pb-16 md:pt-24 md:pb-20">
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* Copy + steps */}
          <div className="text-center lg:text-left">
            <p data-reveal className="eyebrow">Visit {site.name}</p>
            <h2 data-reveal className="mt-4 font-display text-[clamp(2.9rem,5.6vw,5.2rem)] leading-[0.92] font-light">
              Try it on. <em className="block text-gold-deep">Take your time.</em>
            </h2>
            <p data-reveal className="mx-auto mt-5 max-w-md text-ink/75 lg:mx-0">
              Send us the code of any piece before you come in, and we&apos;ll have it ready for you to try.
            </p>

            <ol className="steps relative mt-10 grid grid-cols-3 gap-4">
              <span aria-hidden="true" className="absolute top-4 right-[16.66%] left-[16.66%] h-px bg-ink/10">
                <span className="steps-line block h-full origin-left bg-gold" />
              </span>
              {steps.map(([t, desc], i) => (
                <li key={t} data-reveal className="relative text-center">
                  <span className="relative mx-auto grid size-8 place-items-center rounded-full border border-gold bg-ivory font-display text-base text-gold-deep italic">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl md:text-2xl">{t}</h3>
                  <p className="mx-auto mt-1 max-w-[11rem] text-xs leading-relaxed text-ink/65 md:text-[0.8rem]">{desc}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Photo fan on a soft arch */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-[-10%] bg-[radial-gradient(closest-side,rgb(214_189_138/0.38),transparent)]"
            />
            <div className="fan relative mx-auto h-[19rem] max-w-xl md:h-[24rem]">
              {fan.map((f) => (
                <div
                  key={f.code}
                  className={`fan-${f.pos} absolute top-4 left-1/2 -ml-[5.5rem] w-44 md:-ml-[6.75rem] md:w-54 ${f.pos === "center" ? "z-10" : ""}`}
                >
                  <div className="overflow-hidden border-[5px] border-ivory bg-sand shadow-[0_26px_50px_-22px_rgb(22_17_14/0.45)]">
                    <Image
                      src={`/products/${f.code}.jpg`}
                      alt={f.alt}
                      width={PHOTO.width}
                      height={PHOTO.height}
                      sizes="14rem"
                      className="aspect-3/4 w-full object-cover"
                    />
                  </div>
                </div>
              ))}

              {/* Hanging jewellery price tag on the centre piece */}
              <div className="price-tag absolute top-[55%] left-1/2 z-20 ml-3 sm:ml-10 md:ml-14">
                <div className="relative origin-[1.05rem_50%] motion-safe:animate-[swing_4.5s_ease-in-out_infinite]">
                  {/* tag body: gold edge layer + ivory face, both clipped to a tag shape */}
                  <div className="bg-gold p-px shadow-xl shadow-ink/20 [clip-path:polygon(1.4rem_0,100%_0,100%_100%,1.4rem_100%,0_50%)]">
                    <div className="relative bg-[#fbf7f0] py-3 pr-5 pl-9 [clip-path:polygon(1.4rem_0,100%_0,100%_100%,1.4rem_100%,0_50%)]">
                      <span aria-hidden="true" className="absolute top-1/2 left-3 size-2.5 -translate-y-1/2 rounded-full border border-gold bg-ivory" />
                      <p className="text-[0.55rem] font-medium tracking-[0.28em] text-gold-deep uppercase">Code</p>
                      <p className="font-display text-xl leading-tight text-ink">{tagged.code}</p>
                      <p className="mt-1 border-t border-dashed border-gold/50 pt-1 text-[0.62rem] tracking-wide whitespace-nowrap text-ink/70">
                        {tagged.metal}
                        <span className="hidden sm:inline"> · </span>
                        <br className="sm:hidden" />
                        {formatPrice(tagged.price)}
                      </p>
                    </div>
                  </div>
                  {/* string */}
                  <svg aria-hidden="true" viewBox="0 0 60 40" className="pointer-events-none absolute top-0 -left-10 h-10 w-15 text-gold">
                    <path d="M2 4 C 20 4, 40 20, 56 34" fill="none" stroke="currentColor" strokeWidth="1.1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact strip */}
        <dl className="relative mt-14 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {info.map(({ icon: Icon, label, value, href, cta, external }) => (
            <div key={label} data-reveal className="group relative bg-ivory px-6 py-5 transition-colors duration-500 hover:bg-[#fbf7f1]">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-sand text-gold-deep transition-colors duration-500 group-hover:bg-ink group-hover:text-gold-soft">
                  <Icon className="size-3.5" />
                </span>
                <dt className="text-[0.64rem] font-medium tracking-[0.28em] text-ink/60 uppercase">{label}</dt>
              </div>
              <dd className="mt-3 text-[0.95rem] leading-snug text-ink">{value}</dd>
              {href && (
                <dd className="mt-2">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-1.5 text-[0.7rem] font-medium tracking-[0.18em] text-gold-deep uppercase after:absolute after:inset-0"
                  >
                    {cta}
                    <ArrowIcon className="size-3.5 transition-transform duration-500 ease-lux group-hover:translate-x-1" />
                  </a>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
