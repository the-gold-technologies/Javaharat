import Image from "next/image";
import Link from "next/link";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";
import { ArrowIcon } from "./icons";

const facts = [
  ["14K", "Rose gold"],
  ["22K", "Yellow gold"],
  ["1 code", "Is all you need"],
];

/** Home-page introduction that leads to the About page. */
export default function AboutTeaser() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Arch photo pair */}
        <div data-reveal className="relative mx-auto w-[min(80vw,26rem)] lg:col-span-5">
          <div
            aria-hidden="true"
            className="border-gold/40 absolute inset-0 -translate-x-4 translate-y-4 rounded-t-full border"
          />
          <div className="bg-sand relative aspect-[3/4] overflow-hidden rounded-t-full">
            <Image
              src="/products/DSET1828.jpg"
              alt="Model wearing a 22K yellow-gold necklace"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 26rem, 80vw"
              data-parallax="0.1"
              className="absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover"
            />
          </div>
          <div className="border-ivory bg-sand absolute -right-4 -bottom-10 aspect-square w-[42%] overflow-hidden rounded-full border-[6px] shadow-[0_20px_40px_-18px_rgb(22_17_14/0.5)] md:-right-12">
            <Image
              src="/products/H-LR2364.jpg"
              alt="Rose-gold cocktail ring worn on the hand"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="11rem"
              className="size-full object-cover object-[50%_70%]"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow">
            About {site.name}
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.98] font-light"
          >
            Jewels chosen <em className="text-gold-deep">to be kept</em>
          </h2>
          <p data-reveal className="text-ink/70 mt-6 max-w-lg text-[1.05rem] leading-relaxed">
            {site.name} brings together statement pieces in 14K rose gold and heritage necklaces in
            22K yellow gold. Every piece is photographed as it is worn, so what you see here is what
            you&apos;ll try on in the store.
          </p>

          <dl data-reveal className="border-ink/12 mt-10 grid max-w-lg grid-cols-3 border-y">
            {facts.map(([k, v], i) => (
              <div key={k} className={`py-5 ${i > 0 ? "border-ink/12 border-l pl-5" : ""}`}>
                <dt className="font-display text-gold-deep text-3xl md:text-4xl">{k}</dt>
                <dd className="text-ink/60 mt-1 text-xs tracking-wide">{v}</dd>
              </div>
            ))}
          </dl>

          <Link
            data-reveal
            href="/about"
            className="group text-ink mt-9 inline-flex items-center gap-3 text-[0.95rem] tracking-wide"
          >
            <span className="border-gold/60 group-hover:border-ink border-b pb-1 transition-colors">
              Our story
            </span>
            <span className="border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory grid size-9 place-items-center rounded-full border transition-colors duration-300">
              <ArrowIcon className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
