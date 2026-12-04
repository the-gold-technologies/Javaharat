import { site } from "@/data/site";
import { ArrowIcon, PinIcon } from "@/components/icons";

// Google drops its red marker on the query: exact coordinates when known, else the address.
const pinQuery = site.geo ? `${site.geo.lat},${site.geo.lng}` : site.address;
const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(pinQuery)}&z=17&hl=en&output=embed`;
const directionsHref =
  site.mapsUrl && site.mapsUrl !== "https://maps.google.com"
    ? site.mapsUrl
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pinQuery)}`;

export default function ContactMap() {
  return (
    <section id="map" className="border-ink/10 bg-sand/60 scroll-mt-20 border-t py-16 md:py-22">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal>
            <p className="eyebrow">Find the studio</p>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] font-light md:text-5xl">
              Visit us in <em className="text-gold-deep">Karol Bagh</em>
            </h2>
          </div>

          <a
            data-reveal
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group border-plum/30 hover:border-plum hover:bg-plum hover:text-ivory inline-flex items-center gap-3 self-start border px-6 py-3.5 text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300 md:self-auto"
          >
            <PinIcon className="size-4" />
            Get directions
            <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
        </div>

        <div
          data-reveal
          className="border-ink/12 bg-sand relative mt-10 overflow-hidden border shadow-[0_30px_70px_-42px_rgb(44_21_50/0.35)]"
        >
          <iframe
            title={`${site.name} store location — ${site.address}`}
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-88 w-full border-0 grayscale-20 transition-[filter] duration-700 hover:grayscale-0 md:h-112"
          />

          {/* Address overlay chip on larger screens */}
          <div className="border-gold/25 bg-ivory/95 hidden max-w-xs border p-5 backdrop-blur-md md:absolute md:bottom-5 md:left-5 md:flex md:gap-4">
            <span className="relative grid size-10 shrink-0 place-items-center">
              <span className="bg-gold/30 absolute inset-0 animate-ping rounded-full motion-reduce:hidden" />
              <span className="bg-plum text-gold-soft relative grid size-10 place-items-center rounded-full">
                <PinIcon className="size-4" />
              </span>
            </span>
            <div>
              <p className="text-gold-deep text-[0.6rem] font-medium tracking-[0.26em] uppercase">
                {site.name} · {site.byline}
              </p>
              <p className="font-display mt-1.5 text-xl leading-snug">{site.address}</p>
              <p className="text-ink/60 mt-2 text-xs">{site.hours}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
