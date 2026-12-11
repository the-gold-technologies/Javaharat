import Image from "next/image";
import { ArrowIcon } from "@/components/icons";
import { withCounts, PHOTO } from "@/data/products";
import { getProducts } from "@/lib/cms/content";

/** Three arched collection tiles in the hero; they filter the catalogue below. */
export default async function CollectionArches() {
  const collectionsWithCounts = withCounts(await getProducts());
  return (
    <ul className="grid grid-cols-3 items-end gap-3 sm:gap-5">
      {collectionsWithCounts.map((c, i) => (
        <li key={c.id} className={`ph-tile ${i === 1 ? "lg:-translate-y-10" : ""}`}>
          <a href="#catalogue" data-filter={c.id} className="group block text-center">
            <span className="border-gold-soft/35 group-hover:border-gold-soft block rounded-t-full border p-1.5 transition-colors duration-500">
              <span className="bg-plum-soft relative block aspect-[3/5] overflow-hidden rounded-t-full">
                <Image
                  src={c.cover}
                  alt=""
                  width={PHOTO.width}
                  height={PHOTO.height}
                  priority
                  sizes="(min-width: 1024px) 10rem, 30vw"
                  className="ease-lux absolute inset-0 size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                />
              </span>
            </span>
            <span className="font-display mt-4 block text-lg leading-tight sm:text-xl md:text-2xl">
              {c.name}
            </span>
            <span className="text-gold-soft mt-1 inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.22em] uppercase">
              {c.count} pieces
              <ArrowIcon className="ease-lux size-3 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
