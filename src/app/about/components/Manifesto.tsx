"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";
import { img } from "./shared";

const figures = [
  { n: "20", suffix: "", label: "Years", detail: "Nearly two decades in the trade" },
  { n: "100", suffix: "%", label: "IGI-certified", detail: "Every diamond piece" },
  { n: "03", suffix: "", label: "Institutes", detail: "Founder's design & gem training" },
  { n: "01", suffix: "", label: "Studio", detail: "Karol Bagh, New Delhi" },
];

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  // figures count up when they scroll into view
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".mf-num").forEach((el) => {
          const to = Number(el.dataset.to);
          const v = { n: 0 };
          gsap.to(v, {
            n: to,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(v.n)).padStart(2, "0") + (el.dataset.suffix ?? "");
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ivory relative overflow-hidden py-24 md:py-32">
      {/* faint plum glow + watermark word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -right-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(61_34_69/0.08),transparent)]"
      />
      <p
        aria-hidden="true"
        className="font-display text-plum/[0.04] pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 text-[22vw] leading-none whitespace-nowrap italic select-none"
      >
        jawāhirāt
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Photo composition */}
        <div
          data-reveal
          className="relative mx-auto w-[min(82vw,26rem)] lg:col-span-5 lg:mx-0 lg:w-full lg:max-w-[26rem]"
        >
          <div
            aria-hidden="true"
            className="border-gold/45 absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border"
          />
          <div className="bg-sand relative aspect-[3/4] overflow-hidden rounded-t-full">
            <Image
              src={img("DSET1967")}
              alt="Model wearing a 22K yellow-gold necklace"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 24rem, 78vw"
              data-parallax="0.12"
              className="absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover"
            />
          </div>
          <div className="border-ivory bg-sand absolute -right-6 -bottom-8 aspect-square w-[40%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-18px_rgb(44_21_50/0.5)] md:-right-12">
            <Image
              src={img("H-NS305")}
              alt="14K rose-gold necklace with green stones"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="10rem"
              className="size-full object-cover object-[50%_45%]"
            />
          </div>
        </div>

        {/* Copy + figures */}
        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow">
            A self-made story
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.95] font-light"
          >
            A first-generation journey <em className="text-gold-deep">in fine diamonds</em>
          </h2>

          <p data-reveal className="text-ink/70 mt-6 max-w-2xl text-[1.02rem] leading-relaxed">
            Founded by <strong className="text-ink font-medium">{site.founder}</strong>,{" "}
            <strong className="text-ink font-medium">
              {site.name} {site.byline.toLowerCase()}
            </strong>{" "}
            is a first-generation jewellery house built on formal gemological training rather than
            inherited legacy — earning trust one stone at a time.
          </p>
          <p data-reveal className="text-ink/70 mt-4 max-w-2xl text-[1.02rem] leading-relaxed">
            From our studio at <strong className="text-ink font-medium">{site.address}</strong>, we
            pair technical stone grading with in-house manufacturing to offer certified diamond
            jewellery at honest, transparent value.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {figures.map((f) => (
              <div
                key={f.label}
                data-reveal
                className="group bg-plum text-ivory ease-lux relative overflow-hidden px-5 py-6 transition-transform duration-500 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-24 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.25),transparent)]"
                />
                <dt className="text-gold-soft/80 text-[0.6rem] font-medium tracking-[0.28em] uppercase">
                  {f.label}
                </dt>
                <dd
                  data-to={Number(f.n)}
                  data-suffix={f.suffix}
                  className="mf-num font-display text-gold-soft mt-2 text-5xl leading-none font-light [font-variant-numeric:lining-nums_tabular-nums]"
                >
                  {f.n}
                  {f.suffix}
                </dd>
                <dd className="text-ivory/65 mt-2 text-xs leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
