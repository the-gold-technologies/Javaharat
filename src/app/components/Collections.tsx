import Image from "next/image";
import { categories, PHOTO } from "@/data/products";
import { getProducts } from "@/lib/cms/content";
import { ArrowIcon } from "@/components/icons";

export default async function Collections() {
  const products = await getProducts();
  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10 md:py-36"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div data-reveal>
          <p className="eyebrow">The Collections</p>
          <h2 className="font-display mt-4 text-5xl leading-none font-light md:text-7xl">
            Three ways <em className="text-gold">to shine</em>
          </h2>
        </div>
        <p data-reveal className="text-ink/65 max-w-sm">
          From statement rose-gold cocktail rings to 22K heritage necklaces, every piece is
          photographed as it is worn.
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
              <div className="bg-sand relative aspect-3/4 overflow-hidden">
                <Image
                  src={c.cover}
                  alt={c.name}
                  width={PHOTO.width}
                  height={PHOTO.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                />
                {/* solid logo plum at the base, fading into the photo */}
                <div className="from-plum via-plum/45 absolute inset-0 bg-gradient-to-t via-35% to-transparent to-70%" />
              </div>
              <div className="text-ivory absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-gold-soft text-[0.68rem] tracking-[0.3em] uppercase">
                  {String(i + 1).padStart(2, "0")} · {count} pieces
                </p>
                <h3 className="font-display mt-2 text-3xl md:text-4xl">{c.name}</h3>
                <p className="text-ivory/75 mt-2 text-sm">{c.line}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm">
                  View pieces
                  <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
