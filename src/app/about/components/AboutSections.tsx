"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products, PHOTO, productsHref } from "@/data/products";
import { site, whatsappLink, enquiryText } from "@/data/site";
import { ArrowIcon } from "@/components/icons";

/*
 * About page sections.
 * Copy follows the client's "About Us — Website Developer Content Pack".
 * TODO(client): founder portrait and studio photos for the intro/founder sections.
 */

const img = (code: string) => `/products/${code}.jpg`;
/** "Jvaharat by Govind Impex" */
const brand = `${site.name} ${site.byline.replace(/^By/, "by")}`;

/* ───────────────────────── Opening (dark) ───────────────────────── */

export function AboutHero() {
  const root = useRef<HTMLElement>(null);
  const tone = "44 21 50"; // --color-plum (#2c1532)

  useGSAP(
    () => {
      const el = root.current!;
      gsap.set(el.querySelector("[data-hero]"), { opacity: 1 });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".ah-bg", { scale: 1.12, duration: 2.2 }, 0)
          .from(".ah-line > span", { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
          .from(".ah-fade", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.35);

        gsap.to(".ah-bg", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="bg-plum text-ivory relative h-[84svh] min-h-[34rem] overflow-hidden md:h-[88svh]"
    >
      <div data-hero className="absolute inset-0" style={{ backgroundColor: `rgb(${tone})` }}>
        {/* ambient backdrop: same photo, blurred, over the section's own tone */}
        <Image
          src={img("HNS588")}
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          sizes="40vw"
          loading="eager"
          className="absolute inset-0 hidden size-full scale-125 transform-gpu object-cover blur-2xl brightness-[0.45] md:block"
        />
        {/* sharp photo on the right, fading into the backdrop */}
        <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[62%] md:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
          <Image
            src={img("HNS588")}
            alt="Model wearing a 14K rose-gold ruby necklace and matching earrings"
            width={PHOTO.width}
            height={PHOTO.height}
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="ah-bg absolute inset-0 size-full object-cover will-change-transform max-md:object-[50%_38%] md:object-[50%_42%]"
          />
        </div>

        {/* legibility washes (matching Homepage Hero, with brand plum shade) */}
        <span aria-hidden="true" className="bg-plum/30 absolute inset-0 mix-blend-multiply" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-32 size-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(96_48_108/0.38),transparent)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 max-md:hidden"
          style={{
            background: `linear-gradient(to right, rgb(${tone} / 0.85) 0%, rgb(${tone} / 0.42) 52%, transparent 100%)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/4 md:hidden"
          style={{
            background: `linear-gradient(to top, rgb(${tone} / 0.96), rgb(${tone} / 0.55) 45%, transparent)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-1/3 md:block"
          style={{
            background: `linear-gradient(to top, rgb(${tone} / 0.6), rgb(${tone} / 0.1) 50%, transparent)`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40"
          style={{
            background: `linear-gradient(to bottom, rgb(${tone} / 0.5), transparent)`,
          }}
        />

        {/* copy */}
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-14 md:items-center md:px-10 md:pb-0">
          <div className="max-w-xl">
            <p className="ah-fade text-gold-soft flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.32em] uppercase">
              <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
              Our story
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.8rem,6.6vw,6.2rem)] leading-[0.92] font-light tracking-[-0.01em]">
              <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="block">Built from</span>
              </span>
              <span className="ah-line -mb-[0.14em] block overflow-hidden pb-[0.22em]">
                <span className="text-gold-soft block italic">the ground up</span>
              </span>
              <span className="sr-only">
                : nearly two decades of passion, gemological mastery, and honest craftsmanship
              </span>
            </h1>
            <p
              aria-hidden="true"
              className="ah-fade font-display text-gold-soft/90 mt-4 max-w-md text-xl leading-snug italic"
            >
              Nearly two decades of passion, gemological mastery, and honest craftsmanship.
            </p>
            <p className="ah-fade text-ivory/80 mt-4 max-w-md text-[1.02rem] leading-relaxed">
              From Karol Bagh, New Delhi, {brand} brings IGI-certified, manufacturer-direct diamond
              jewellery straight to you.
            </p>
            <div className="ah-fade mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group bg-ivory text-ink hover:bg-gold-soft inline-flex items-center gap-3 px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300"
              >
                Book consultation
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="border-ivory/40 hover:border-ivory hover:bg-ivory/10 inline-flex items-center gap-2 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-300"
              >
                Explore collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Our name + figures ───────────────────────── */

const figures = [
  { n: "20", suffix: "", label: "Years", detail: "Nearly two decades in the trade" },
  { n: "100", suffix: "%", label: "IGI-certified", detail: "Every diamond piece" },
  { n: "03", suffix: "", label: "Institutes", detail: "Founder's design & gem training" },
  { n: "01", suffix: "", label: "Studio", detail: "Karol Bagh, New Delhi" },
];

export function Manifesto() {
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
            <strong className="text-ink font-medium">{brand}</strong> is a first-generation
            jewellery house built on formal gemological training rather than inherited legacy —
            earning trust one stone at a time.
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

/* ───────────────────────── Our journey (timeline) ───────────────────────── */

// TODO(client): swap the photos for real ones (Dadri store, Karol Bagh office, workshop, launch).
const milestones = [
  {
    year: "2007",
    place: "Dadri",
    title: "A first-generation beginning in Dadri",
    body: `Without a family background in the trade, ${site.founder} stepped into the retail jewellery industry by opening Govind Gems and Jewellers in Dadri (near Greater Noida). Starting from scratch taught us the true value of customer trust, fair pricing, and personal relationships.`,
    photo: img("DSET1828"),
    alt: "Model wearing a 22K yellow-gold heritage necklace",
  },
  {
    year: "2011 – 2017",
    place: "Karol Bagh",
    title: "Moving to Karol Bagh & mastering loose diamonds",
    body: "Driven by ambition to grow, we shifted operations to Karol Bagh, New Delhi, focusing on the wholesale loose diamond trade. Competing and succeeding in one of India's most established diamond markets sharpened our stone-sourcing network and quality standards.",
    photo: img("H-LR2364"),
    alt: "Hand wearing a stone-set cocktail ring",
  },
  {
    year: "2017",
    place: "Govind Impex",
    title: "Diamond jewellery manufacturing",
    body: "Building on our diamond-sourcing strength, we expanded into full-scale diamond jewellery manufacturing under Govind Impex, pairing technical stone selection with skilled craftsmanship.",
    photo: img("H-NS355"),
    alt: "Model wearing a rose-gold ruby necklace",
  },
  {
    year: "2023",
    place: "The brand",
    title: `Launching ${brand}`,
    body: `We launched our dedicated consumer retail brand, ${brand}, connecting our manufacturing expertise directly with modern jewellery buyers seeking certified quality, contemporary designs, and transparent value.`,
    photo: img("HNS588"),
    alt: "Model wearing a 14K rose-gold ruby necklace",
  },
];

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // the milestone crossing the middle of the screen drives the photo on the left
  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-step")));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".jr-rail", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: ".jr-list", start: "top 60%", end: "bottom 55%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  const current = milestones[active];

  return (
    <section
      ref={root}
      id="journey"
      className="bg-plum text-ivory relative scroll-mt-0 overflow-clip py-24 md:py-32"
    >
      {/* backdrop: festive-gold photo, deeply washed in plum */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/hero/festive-gold.jpg"
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          sizes="100vw"
          data-parallax="0.15"
          className="absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover opacity-25 blur-sm"
        />
        <span className="bg-plum/80 absolute inset-0" />
        <span className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(44_21_50)_0%,transparent_18%,transparent_82%,rgb(44_21_50)_100%)]" />
        <span className="absolute top-1/3 -left-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.14),transparent)]" />
      </div>
      {/* giant year watermark */}
      <p
        aria-hidden="true"
        key={current.year}
        className="font-display text-ivory/[0.035] pointer-events-none absolute right-6 bottom-[-2.5vw] text-[17vw] leading-none font-light italic select-none motion-safe:animate-[countin_0.9s_cubic-bezier(0.22,1,0.36,1)_both]"
      >
        {current.year.slice(0, 4)}
      </p>

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <p
            data-reveal
            className="text-gold-soft flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.32em] uppercase"
          >
            <span className="bg-gold-soft h-px w-8" aria-hidden="true" />
            Our journey
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.98] font-light"
          >
            From a small-town store to{" "}
            <em className="text-gold-soft">certified diamond craftsmanship</em>
          </h2>
        </div>

        <div className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* sticky arch photo (large screens) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block lg:self-start">
            <div className="relative mx-auto w-full max-w-[24rem]">
              <div
                aria-hidden="true"
                className="border-gold-soft/45 absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border"
              />
              <div className="bg-plum-soft relative aspect-[3/4] overflow-hidden rounded-t-full shadow-[0_40px_70px_-30px_rgb(0_0_0/0.7)]">
                {milestones.map((m, i) => (
                  <Image
                    key={m.year}
                    src={m.photo}
                    alt={i === active ? m.alt : ""}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="24rem"
                    className={`ease-lux absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1.1s] ${
                      i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                  />
                ))}
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgb(44_21_50/0.85),transparent)]" />
                <div
                  key={current.year}
                  className="absolute inset-x-0 bottom-7 text-center motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
                >
                  <p className="text-gold-soft text-[0.62rem] tracking-[0.3em] uppercase">
                    {current.place}
                  </p>
                  <p className="font-display mt-1 text-4xl font-light italic">{current.year}</p>
                </div>
              </div>
              {/* progress dots */}
              <div className="mt-8 flex items-center justify-center gap-2" aria-hidden="true">
                {milestones.map((m, i) => (
                  <span
                    key={m.year}
                    className={`ease-lux h-px transition-all duration-700 ${
                      i === active ? "bg-gold-soft w-10" : "bg-ivory/25 w-5"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* timeline */}
          <ol className="jr-list relative lg:col-span-6 lg:col-start-7">
            <span
              aria-hidden="true"
              className="bg-ivory/15 absolute top-3 bottom-3 left-[0.42rem] w-px"
            />
            <span
              aria-hidden="true"
              className="jr-rail bg-gold-soft absolute top-3 bottom-3 left-[0.42rem] w-px"
            />
            {milestones.map((m, i) => (
              <li
                key={m.year}
                data-step={i}
                data-reveal
                className="relative pb-16 pl-10 last:pb-0 md:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`ease-lux absolute top-2 left-0 size-[0.9rem] rounded-full border-2 transition-colors duration-500 ${
                    i <= active ? "border-gold-soft bg-gold-soft" : "border-gold-soft bg-plum"
                  }`}
                />
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-gold-soft text-3xl leading-none italic [font-variant-numeric:lining-nums]">
                    {m.year}
                  </span>
                  <span className="text-ivory/45 text-[0.62rem] tracking-[0.28em] uppercase">
                    {m.place}
                  </span>
                </p>
                {/* inline photo on smaller screens */}
                <div className="bg-plum-soft relative mt-5 aspect-[4/3] overflow-hidden rounded-t-[10rem] lg:hidden">
                  <Image
                    src={m.photo}
                    alt={m.alt}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="(min-width: 768px) 80vw, 100vw"
                    className="absolute inset-0 size-full object-cover object-[50%_25%]"
                  />
                </div>
                <h3 className="font-display mt-4 text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-balance">
                  {m.title}
                </h3>
                <p className="text-ivory/70 mt-3 leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Founder's credentials ───────────────────────── */

const credentials = [
  {
    field: "Jewellery Designing",
    school: "Jewellery Product Development Centre (JPDC)",
    place: "Jhandewalan, New Delhi",
  },
  {
    field: "Diamond Grading Diploma",
    school: "Indian Diamond Institute (IDI)",
    place: "Surat",
  },
  {
    field: "Gem Identification",
    school: "Gem Testing Laboratory (GTL)",
    place: "Jaipur",
  },
];

export function Founder() {
  return (
    <section id="founder" className="bg-ivory relative scroll-mt-0 overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p data-reveal className="eyebrow">
              Meet founder {site.founder}
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
            >
              Expertise earned <em className="text-gold-deep">through education</em>
            </h2>
          </div>
          <p
            data-reveal
            className="text-ink/70 text-[1.05rem] leading-relaxed lg:col-span-6 lg:col-start-7 lg:self-end"
          >
            Entering the jewellery trade as a first-generation founder meant building credibility
            through formal technical mastery. {site.founder} trained across three of India&apos;s
            premier jewellery and gemological institutions.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {credentials.map((c, i) => (
            <li
              key={c.field}
              data-reveal
              className="group border-gold/30 ease-lux relative overflow-hidden border bg-[#fdfaf5] px-7 pt-8 pb-9 transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(44_21_50/0.45)]"
            >
              <span
                aria-hidden="true"
                className="bg-gold/60 absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
              />
              <span className="font-display text-gold-deep text-sm italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-2 text-[1.85rem] leading-tight">{c.field}</h3>
              <p className="text-ink/75 mt-4 text-[0.95rem] leading-snug">{c.school}</p>
              <p className="text-ink/50 mt-1 text-xs tracking-[0.2em] uppercase">{c.place}</p>
            </li>
          ))}
        </ol>

        <p
          data-reveal
          className="font-display text-ink/80 border-gold mx-auto mt-14 max-w-3xl border-l-2 pl-6 text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug italic"
        >
          Because our founder is both a trained designer and a certified diamond grader, every piece
          at {site.name} is crafted with an eye for aesthetics and evaluated at strict technical
          standards before it ever reaches a client.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── The Jvaharat promise ───────────────────────── */

const promises: {
  title: string;
  body: string;
  photo: string;
  alt: string;
  caption: string;
  cta: string;
  href: string;
  external?: boolean;
  /** tilt (deg) and vertical offset on large screens — gives the pinned-board look */
  tilt: number;
  drop: string;
}[] = [
  {
    title: "IGI-certified diamonds",
    body: "Each diamond piece is IGI-certified, verifying cut, colour, clarity, and carat weight.",
    photo: img("H-LR3445"),
    alt: "Hands wearing a rose-gold cocktail dual finger ring",
    caption: "IGI certified",
    cta: "See the collection",
    href: "/products",
    tilt: -6,
    drop: "lg:mt-0",
  },
  {
    title: "Direct from maker",
    body: "In-house manufacturing and direct stone sourcing (GJEPC member) for honest, direct pricing.",
    photo: img("HNS588"),
    alt: "Model wearing a 14K rose-gold necklace",
    caption: "Maker direct",
    cta: "Ask today's price",
    href: whatsappLink(enquiryText()),
    external: true,
    tilt: 3,
    drop: "lg:mt-28",
  },
  {
    title: "Honest & transparent",
    body: "Built on clarity and customer education — we guide you honestly on every stone and setting.",
    photo: img("DSET233"),
    alt: "Model wearing a 22K yellow-gold necklace",
    caption: "In clear view",
    cta: "Ask us anything",
    href: "/contact",
    tilt: -3,
    drop: "lg:mt-8",
  },
  {
    title: "Bespoke customisation",
    body: "Bespoke rings, necklaces, and bridal pieces crafted to match your personal style and budget.",
    photo: "/hero/choker.jpg",
    alt: "Model wearing a red-stone choker",
    caption: "Made for you",
    cta: "Plan a custom piece",
    href: whatsappLink(`Hello ${site.name}, I'd like to discuss a custom piece.`),
    external: true,
    tilt: 6,
    drop: "lg:mt-36",
  },
];

/** Handcrafted brass-gold push-pin anchored to the polaroid's top border. */
function Pin({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-8 w-9 -translate-x-1/2"
    >
      <defs>
        <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16110e" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#16110e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#16110e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7a5b24" />
          <stop offset="35%" stopColor="#dfc792" />
          <stop offset="70%" stopColor="#a8823f" />
          <stop offset="100%" stopColor="#5e4418" />
        </linearGradient>
        <linearGradient id={`${id}-neck`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6e511e" />
          <stop offset="40%" stopColor="#d6bd8a" />
          <stop offset="100%" stopColor="#5e4418" />
        </linearGradient>
        <radialGradient id={`${id}-head`} cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fcf3dc" />
          <stop offset="30%" stopColor="#e2ca96" />
          <stop offset="72%" stopColor="#a8823f" />
          <stop offset="100%" stopColor="#694d1c" />
        </radialGradient>
      </defs>

      {/* soft cast shadow on the paper */}
      <ellipse cx="19.5" cy="24.5" rx="9" ry="4.5" fill={`url(#${id}-shadow)`} />
      {/* pinhole where the pin meets the card */}
      <ellipse cx="18" cy="24.2" rx="1.8" ry="0.85" fill="#2a211c" opacity="0.45" />

      {/* base flange */}
      <ellipse cx="18" cy="22.4" rx="7.2" ry="2.5" fill={`url(#${id}-rim)`} />
      <ellipse cx="18" cy="21.9" rx="6.4" ry="1.8" fill="#ebd6a7" opacity="0.45" />

      {/* tapered neck */}
      <path d="M14.6 16.2 L15.5 21.8 Q18 23 20.5 21.8 L21.4 16.2 Z" fill={`url(#${id}-neck)`} />

      {/* domed gold head */}
      <circle cx="18" cy="11.5" r="8.4" fill={`url(#${id}-head)`} />
      <circle
        cx="18"
        cy="11.5"
        r="8.1"
        fill="none"
        stroke="#fff6df"
        strokeOpacity="0.4"
        strokeWidth="0.6"
      />
      {/* specular glint */}
      <ellipse
        cx="15.1"
        cy="8.4"
        rx="2.4"
        ry="1.4"
        transform="rotate(-28 15.1 8.4)"
        fill="#fffaf0"
        opacity="0.72"
      />
    </svg>
  );
}

export function Promises() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: root.current, start: "top 65%", once: true };
        // string draws across, then each photo drops onto its pin
        const path = root.current!.querySelector<SVGPathElement>(".pb-string");
        if (path) {
          const len = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", scrollTrigger: st },
          );
        }
        gsap.from(".pb-photo", {
          y: -70,
          rotation: (i: number) => (i % 2 ? 10 : -10),
          opacity: 0,
          duration: 1.3,
          ease: "back.out(1.4)",
          stagger: 0.16,
          delay: 0.3,
          scrollTrigger: st,
        });
        gsap.from(".pb-copy", {
          y: 24,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.16,
          delay: 0.8,
          scrollTrigger: st,
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="expect"
      ref={root}
      className="relative scroll-mt-0 overflow-hidden bg-[linear-gradient(180deg,#f6f0e7_0%,#ece0ea_45%,#e8dbe7_70%,#f3ece9_100%)] py-14 md:py-20"
    >
      {/* soft gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[60rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.18),rgb(61_34_69/0.06)_60%,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="eyebrow">
            Why choose {site.name}
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
          >
            The {site.name} <em className="text-gold-deep">promise</em>
          </h2>
          {/* fine gold scalloped border */}
          <div
            data-reveal
            aria-hidden="true"
            className="mx-auto mt-8 h-3 w-64 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2212%22%3E%3Cpath%20d=%22M0%202a8%208%200%200%200%2016%200%22%20fill=%22none%22%20stroke=%22%23a8823f%22%20stroke-opacity=%220.7%22/%3E%3C/svg%3E')] bg-[length:16px_12px] bg-repeat-x"
          />
        </div>

        <div className="relative mt-20 md:mt-24">
          {/* the string the photos hang from (large screens) */}
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-10 hidden h-64 w-full lg:block"
          >
            <path
              className="pb-string"
              d="M-10 40 C 90 20, 160 30, 150 30 S 330 150, 450 140 S 640 60, 750 55 S 980 200, 1060 175 S 1180 130, 1215 140"
              fill="none"
              stroke="#a8823f"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ul className="relative grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
            {promises.map((p, i) => {
              const Cta = p.external ? "a" : Link;
              return (
                <li key={p.title} className={`flex flex-col items-center text-center ${p.drop}`}>
                  {/* polaroid */}
                  <div
                    className="pb-photo group/photo relative w-full max-w-[17rem]"
                    style={{ rotate: `${p.tilt}deg` }}
                  >
                    <div
                      className="ease-lux relative bg-[#fdfaf5] p-3 pb-12 shadow-[0_24px_40px_-22px_rgb(44_21_50/0.45),0_2px_6px_rgb(22_17_14/0.08)] transition-[translate,rotate,box-shadow] duration-700 will-change-transform group-hover/photo:-translate-y-2 group-hover/photo:-rotate-[var(--untilt)] group-hover/photo:shadow-[0_40px_60px_-28px_rgb(44_21_50/0.5)]"
                      style={{ ["--untilt" as string]: `${p.tilt}deg` }}
                    >
                      <Pin id={`pin-${i}`} />
                      <div className="bg-sand relative aspect-square overflow-hidden">
                        <Image
                          src={p.photo}
                          alt={p.alt}
                          width={PHOTO.width}
                          height={PHOTO.height}
                          sizes="17rem"
                          className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.1s] will-change-transform group-hover/photo:scale-[1.06]"
                        />
                      </div>
                      <p className="font-display text-ink/60 absolute inset-x-0 bottom-3 text-center text-lg italic">
                        {p.caption}
                      </p>
                    </div>
                  </div>

                  {/* copy */}
                  <div className="pb-copy mt-10 flex max-w-[17rem] flex-col items-center">
                    <span className="font-display text-gold-deep text-sm italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display mt-1 text-[1.55rem] leading-tight whitespace-nowrap">
                      {p.title}
                    </h3>
                    <p className="text-ink/65 mt-3 text-[0.95rem] leading-relaxed">{p.body}</p>
                    <Cta
                      href={p.href}
                      {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group bg-plum text-ivory hover:bg-gold mt-6 inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm transition-colors duration-300"
                    >
                      {p.cta}
                      <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </Cta>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Full-bleed quote ───────────────────────── */

export function AboutQuote() {
  return (
    <section className="bg-plum text-ivory relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero/festive-gold.jpg"
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          sizes="100vw"
          data-parallax="0.2"
          className="absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover object-[50%_40%]"
        />
        <span aria-hidden="true" className="bg-plum/75 absolute inset-0" />
      </div>
      <figure className="relative mx-auto max-w-4xl px-5 py-32 text-center md:px-10 md:py-44">
        <span
          aria-hidden="true"
          className="font-display text-gold-soft block text-7xl leading-none"
        >
          “
        </span>
        <blockquote
          data-reveal
          className="font-display mt-2 text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.1] font-light"
        >
          Earning customer trust, <em className="text-gold-soft">one stone at a time.</em>
        </blockquote>
        <figcaption
          data-reveal
          className="text-gold-soft/80 mt-8 text-[0.68rem] tracking-[0.32em] uppercase"
        >
          {site.name} · {site.byline}
        </figcaption>
      </figure>
    </section>
  );
}

/* ───────────────────────── Lookbook (masonry gallery) ───────────────────────── */

/** Editorial look names (styling titles, not product names). */
const looks: { code: string; look: string; focus?: string }[] = [
  { code: "HNS597", look: "Blush & green" },
  { code: "H-LR2364", look: "A ring on red", focus: "object-[50%_40%]" },
  { code: "SRCH2688", look: "Festive gold" },
  { code: "ONS52", look: "After dark" },
  { code: "DSET1985", look: "Bridal green" },
  { code: "H-NS344", look: "Layered blush" },
  { code: "H-NS355", look: "Ruby & rose" },
  { code: "DSET1828", look: "Heritage gold" },
];

export function Lookbook() {
  const pieces = looks
    .map((l) => ({ ...l, p: products.find((x) => x.code === l.code)! }))
    .filter((l) => l.p != null);
  const n = pieces.length;
  const [active, setActive] = useState(0);
  const go = (i: number) => setActive((i + n) % n);
  const startX = useRef<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false); // pointer over the photos
  const [inView, setInView] = useState(false);
  const current = pieces[active];

  // only autoplay while the section is on screen
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // auto-slide every 3.5s while on screen; restarts its countdown after every change
  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), 3500);
    return () => window.clearTimeout(t);
  }, [active, paused, inView, n]);

  /** Shortest signed distance from the active slide, so the row wraps around. */
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const arrow =
    "border-ivory/30 hover:border-gold-soft hover:bg-gold-soft hover:text-ink grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-300";

  return (
    <section
      ref={section}
      id="lookbook"
      aria-roledescription="carousel"
      aria-label="Lookbook"
      className="bg-plum text-ivory relative scroll-mt-0 overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[56rem] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.14),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        {/* Heading + arrows */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p
              data-reveal
              className="text-gold-soft text-[0.72rem] font-medium tracking-[0.32em] uppercase"
            >
              The lookbook
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
            >
              Worn, <em className="text-gold-soft">not staged</em>
            </h2>
          </div>
          <div data-reveal className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous look"
              onClick={() => go(active - 1)}
              className={arrow}
            >
              <ArrowIcon className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next look"
              onClick={() => go(active + 1)}
              className={arrow}
            >
              <ArrowIcon className="size-4" />
            </button>
          </div>
        </div>

        {/* Arches */}
        <div
          data-reveal
          tabIndex={0}
          aria-label="Use the arrow keys to browse looks"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current == null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            startX.current = null;
          }}
          className="relative mt-14 h-[calc(min(70vw,26rem)*4/3+1.5rem)] touch-pan-y outline-none select-none sm:h-[30rem] md:mt-16 lg:h-[36.5rem]"
        >
          {pieces.map((l, i) => {
            const d = offsetOf(i);
            const on = d === 0;
            const far = Math.abs(d);
            const visible = far <= 2;
            const photo = (
              <>
                <Image
                  src={l.p.image}
                  alt={on ? `${l.p.name} ${l.p.code}, ${l.p.metal}` : ""}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  draggable={false}
                  // one size for every position, so a slide is never re-downloaded when it moves
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 21rem, 70vw"
                  className={`ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ${on ? "group-hover:scale-105" : ""} ${l.focus ?? ""}`}
                />
                {/* dims the side arches (cheaper to animate than a CSS filter) */}
                <span
                  aria-hidden="true"
                  className={`bg-plum ease-lux absolute inset-0 transition-opacity duration-[900ms] ${
                    on ? "opacity-0" : far === 1 ? "opacity-30" : "opacity-55"
                  }`}
                />
              </>
            );
            return (
              <div
                key={l.code}
                aria-hidden={!on}
                className="ease-lux absolute top-3 left-1/2 w-[70vw] max-w-[26rem] transition-[transform,opacity] duration-[900ms] will-change-transform sm:w-[21rem] lg:w-[26rem]"
                style={{
                  // upright row: each step out is smaller and tucks slightly behind the last
                  // (positions are % of the centre width; bottoms stay aligned)
                  transform: `translate3d(calc(-50% + ${Math.sign(d) * (far === 0 ? 0 : far === 1 ? 70 : 124)}%), 0, 0) scale(${on ? 1 : far === 1 ? 0.84 : 0.68})`,
                  transformOrigin: "50% 100%",
                  opacity: visible ? 1 : 0,
                  zIndex: 10 - far,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className={`border-gold-soft/55 ease-lux absolute -inset-x-2.5 -top-2.5 -bottom-2.5 rounded-t-full border transition-opacity duration-700 ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {on ? (
                    <Link
                      href={productsHref(l.p.category)}
                      draggable={false}
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}
                      className="group bg-plum-soft ring-ivory/10 relative block aspect-[3/4] overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.65)] ring-1"
                    >
                      {photo}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => go(i)}
                      aria-label={`Show ${l.look}`}
                      className="bg-plum-soft ring-ivory/10 relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgb(0_0_0/0.65)] ring-1"
                    >
                      {photo}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Caption row: counter · look · actions */}
        <div className="mt-16 md:mt-20">
          <div className="grid items-center gap-8 text-center md:grid-cols-[auto_1fr_auto] md:gap-10 md:text-left">
            <p className="font-display text-ivory/40 text-2xl [font-variant-numeric:lining-nums_tabular-nums]">
              <span className="text-gold-soft text-5xl font-light italic md:text-6xl">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="mx-1">/</span>
              {String(n).padStart(2, "0")}
            </p>

            <p
              key={current.code}
              aria-live="polite"
              className="md:border-ivory/12 motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both] md:border-l md:pl-10"
            >
              <span className="text-gold-soft block text-[0.62rem] tracking-[0.28em] uppercase">
                Look {String(active + 1).padStart(2, "0")} · {current.p.code}
              </span>
              <span className="font-display mt-1.5 block text-4xl leading-tight font-light md:text-[2.8rem]">
                {current.look}
              </span>
              <span className="text-ivory/60 mt-1 block text-sm">
                {current.p.name} · {current.p.metal}
              </span>
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:justify-end">
              <Link
                href={productsHref(current.p.category)}
                className="group bg-gold-soft text-ink hover:bg-ivory inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm tracking-wide transition-colors duration-300"
              >
                View piece
                <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="border-ivory/30 hover:border-ivory inline-flex items-center rounded-full border px-7 py-3.5 text-sm tracking-wide transition-colors duration-300"
              >
                Full collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Closing invitation ───────────────────────── */

export function AboutInvite() {
  return (
    <section className="bg-sand/60 relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <div
          data-reveal
          className="bg-sand relative mx-auto hidden aspect-[3/4] w-56 overflow-hidden rounded-t-full lg:block"
        >
          <Image
            src={img("HNS550")}
            alt="Model wearing a 14K rose-gold necklace"
            width={PHOTO.width}
            height={PHOTO.height}
            sizes="14rem"
            className="size-full object-cover"
          />
        </div>

        <div className="mx-auto max-w-xl text-center">
          <p data-reveal className="eyebrow">
            Visit our studio
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.98] font-light"
          >
            Experience brilliance <em className="text-gold-deep">in person</em>
          </h2>
          <p data-reveal className="text-ink/65 mx-auto mt-5 max-w-md">
            Whether you are celebrating a milestone, shopping for a wedding, or designing a custom
            piece from scratch, we invite you to visit our studio for a personalised, one-on-one
            consultation.
          </p>
          <address data-reveal className="mx-auto mt-6 not-italic">
            <span className="text-gold-deep block text-[0.65rem] font-medium tracking-[0.28em] uppercase">
              {brand}
            </span>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display hover:text-gold-deep mt-1 inline-block text-xl transition-colors"
            >
              {site.address}
            </a>
          </address>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="group bg-plum text-ivory hover:bg-gold inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Book a visit
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/products"
              className="border-plum/30 hover:border-plum hover:bg-plum hover:text-ivory inline-flex items-center gap-2 border px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              Explore products
            </Link>
          </div>
        </div>

        <div
          data-reveal
          className="bg-sand relative mx-auto hidden aspect-[3/4] w-56 overflow-hidden rounded-t-full lg:block lg:translate-y-12"
        >
          <Image
            src={img("DSET1828")}
            alt="Model wearing a 22K yellow-gold necklace"
            width={PHOTO.width}
            height={PHOTO.height}
            sizes="14rem"
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
