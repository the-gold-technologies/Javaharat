import Image from "next/image";
import { PHOTO } from "@/data/products";

/**
 * Editorial "two golds" section. Copy describes only what the product sheet
 * states (metals, purities, collections). Swap in the client's story once the
 * "Your Story" field on the Shop Details tab is filled in.
 */
export default function Story() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:grid-cols-12 md:px-10">
        <div className="relative md:col-span-6">
          <div className="relative ml-[12%] aspect-[3/4] w-[70%] overflow-hidden">
            <Image
              src="/products/ALR619.jpg"
              alt="Hands with a rose-gold cocktail ring set with a blue stone"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 768px) 32vw, 70vw"
              data-parallax="0.18"
              className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
            />
          </div>
          <div data-reveal className="absolute -bottom-12 left-0 aspect-square w-[42%] overflow-hidden border-[6px] border-ivory">
            <Image
              src="/products/DSET1967.jpg"
              alt="22K yellow-gold necklace"
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 768px) 20vw, 42vw"
              className="size-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p data-reveal className="eyebrow">Two golds, one standard</p>
          <h2 data-reveal className="mt-5 font-display text-5xl leading-[0.98] font-light md:text-6xl">
            Blush-toned <em className="text-gold">rose gold</em> for today. Rich <em className="text-gold">22K</em> for
            tradition.
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div data-reveal className="border-t border-ink/15 pt-5">
              <p className="font-display text-4xl">14K</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                Rose gold with sparkling stone settings — cocktail rings and necklaces with a modern finish.
              </p>
            </div>
            <div data-reveal className="border-t border-ink/15 pt-5">
              <p className="font-display text-4xl">22K</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                Yellow gold necklaces with the warmth and weight that festive and bridal wear calls for.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
