import Image from "next/image";
import Link from "next/link";
import { PHOTO } from "@/data/products";
import { site } from "@/data/site";
import { ArrowIcon } from "@/components/icons";
import { brand, img } from "./shared";

export default function AboutInvite() {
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
