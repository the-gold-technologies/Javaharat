import Image from "next/image";
import Link from "next/link";
import { PHOTO, formatPrice, productsHref } from "@/data/products";
import { getProducts } from "@/lib/cms/content";
import { ArrowIcon } from "./icons";

/** One piece from each line, plus a second rose-gold necklace. */
const pickCodes = ["H-LR3445", "HNS597", "DSET1985", "H-NS344"];

/** Home-page teaser for the full catalogue on /products. */
export default async function FeaturedProducts() {
  const products = await getProducts();
  const picks = pickCodes
    .map((code) => products.find((p) => p.code === code))
    .filter((p) => p != null);
  return (
    <section className="bg-sand/60 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p data-reveal className="eyebrow">
              From the catalogue
            </p>
            <h2
              data-reveal
              className="font-display mt-4 text-5xl leading-[0.95] font-light md:text-6xl"
            >
              Pieces to <em className="text-gold-deep">know by code</em>
            </h2>
            <p data-reveal className="text-ink/70 mt-5 max-w-sm">
              Every piece has its own code. Find one you love, send us the code, and we&apos;ll
              reply with the price, weight and availability.
            </p>
            <Link
              data-reveal
              href="/products"
              className="group bg-plum text-ivory hover:bg-gold mt-9 inline-flex items-center gap-3 px-7 py-4 text-[0.72rem] font-medium tracking-[0.25em] uppercase transition-colors duration-300"
            >
              View all {products.length} pieces
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-8 lg:col-span-7 lg:col-start-6">
          {picks.map((p, i) => (
            <li key={p.code} data-reveal className={i % 2 === 1 ? "md:mt-20" : ""}>
              <Link href={productsHref(p.category)} className="group block">
                <div className="bg-sand relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={`${p.name} ${p.code}, ${p.metal}`}
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="(min-width: 1024px) 26vw, 50vw"
                    className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]"
                  />
                  <span className="bg-ivory/90 absolute top-3 left-3 px-2 py-1 text-[0.62rem] tracking-[0.2em] uppercase backdrop-blur-sm">
                    {p.code}
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl leading-tight md:text-2xl">{p.name}</h3>
                    <p className="text-stone mt-1 text-xs md:text-sm">{p.metal}</p>
                    <p className="text-gold-deep mt-2 text-xs tracking-[0.15em] uppercase">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                  <span className="border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory mt-1 grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300">
                    <ArrowIcon className="size-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
