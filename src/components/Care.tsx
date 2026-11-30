import Image from "next/image";
import { PHOTO } from "@/data/products";

/** General jewellery-care guidance (not shop policy). */
const tips = [
  [
    "Last on, first off",
    "Put jewellery on after perfume, lotion and hairspray, and take it off before bed.",
  ],
  [
    "Store separately",
    "Keep each piece in its own soft pouch or lined box so stones and gold don't scratch.",
  ],
  [
    "Wipe after wearing",
    "A soft, dry cloth restores the shine. Avoid harsh cleaners and ultrasonic baths for stone-set pieces.",
  ],
  [
    "Keep it dry",
    "Remove pieces before swimming or bathing — chlorine and soap dull gold and loosen settings.",
  ],
];

export default function Care() {
  return (
    <section id="care" className="scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="bg-sand relative aspect-4/5 overflow-hidden">
            <Image
              src="/products/H-NS344.jpg"
              alt="Model wearing a 14K rose-gold necklace"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 40vw, 100vw"
              data-parallax="0.14"
              className="absolute inset-x-0 top-[-8%] h-[116%] w-full object-cover"
            />
          </div>
          <div
            data-reveal
            className="bg-sand shadow-ink/10 absolute -right-3 -bottom-6 max-w-56 p-5 shadow-xl md:-right-8"
          >
            <p className="font-display text-ink text-xl leading-snug italic">
              &ldquo;Fine jewellery is worn for years. A little care keeps it that way.&rdquo;
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p data-reveal className="eyebrow">
            Jewellery care
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-5xl leading-[0.95] font-light md:text-6xl"
          >
            Made to last. <em className="text-gold-deep block">Kept with care.</em>
          </h2>
          <ol className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {tips.map(([t, d], i) => (
              <li key={t} data-reveal className="border-ink/15 border-t pt-5">
                <span className="font-display text-gold-deep text-3xl italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-2 text-2xl">{t}</h3>
                <p className="text-ink/70 mt-2 text-sm leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
