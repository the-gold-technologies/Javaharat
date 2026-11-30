import Image from "next/image";
import { categories, products, PHOTO } from "@/data/products";
import { ArrowIcon } from "./icons";

export default function Collections() {
  return (
    <section id="collections" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:py-36">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div data-reveal>
          <p className="eyebrow">The Collections</p>
          <h2 className="mt-4 font-display text-5xl leading-none font-light md:text-7xl">
            Three ways <em className="text-gold">to shine</em>
          </h2>
        </div>
        <p data-reveal className="max-w-sm text-ink/65">
          From statement rose-gold cocktail rings to 22K heritage necklaces, every piece is photographed as it is worn.
        </p>
      </div>

      <div className="mt-16 grid items-start gap-6 md:grid-cols-3 md:gap-8">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length;
          return (
            <a
              key={c.id}
              href={`#catalogue`}
              data-filter={c.id}
              data-reveal
              className={`group relative block overflow-hidden ${i === 1 ? "md:mt-16" : ""}`}
            >
              <div className="relative aspect-3/4 overflow-hidden bg-sand">
                <Image
                  src={c.cover}
                  alt={c.name}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-8">
                <p className="text-[0.68rem] tracking-[0.3em] text-gold-soft uppercase">
                  {String(i + 1).padStart(2, "0")} · {count} pieces
                </p>
                <h3 className="mt-2 font-display text-3xl md:text-4xl">{c.name}</h3>
                <p className="mt-2 text-sm text-ivory/75">{c.line}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm">
                  View pieces
                  <ArrowIcon className="size-4 transition-transform duration-500 ease-lux group-hover:translate-x-1.5" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
