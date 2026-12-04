import Image from "next/image";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";

export default function AboutQuote() {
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
