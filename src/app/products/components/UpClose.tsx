"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, PHOTO } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { codesMessage } from "./shared";
import { useCatalog } from "@/components/CatalogProvider";

/** Descriptions are what the photo shows, not specifications. */
const signature = [
  {
    code: "DSET233",
    title: "The layered gold pendant",
    detail:
      "A 22K yellow-gold layered necklace with an enamelled centrepiece and pearl jhumka drops.",
  },
  {
    code: "H-NS305",
    title: "Emerald-green rose gold",
    detail: "Green stones and pearl drops in 14K rose gold, with matching long earrings.",
  },
  {
    code: "H-LR3445",
    title: "The dual finger ring",
    detail: "A cocktail ring in 14K rose gold that spans two fingers, set with white stones.",
  },
] as const;

const ZOOM = 2.6;
const LENS = 180; // px

export default function UpClose() {
  const { byCode } = useCatalog();
  const [active, setActive] = useState(0);
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const s = signature[active];
  const p = byCode(s.code);
  const cat = categories.find((c) => c.id === p.category);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  const bgW = lens ? lens.w * ZOOM : 0;
  const bgH = lens ? lens.w * (PHOTO.height / PHOTO.width) * ZOOM : 0;
  const cropY = lens ? (bgH - lens.h * ZOOM) / 2 : 0;

  return (
    <section
      id="up-close"
      className="bg-ivory relative scroll-mt-16 overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(214_189_138/0.18),transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Photo with loupe */}
        <div className="lg:col-span-6">
          <div
            data-reveal
            onPointerMove={move}
            onPointerDown={move}
            onPointerLeave={() => setLens(null)}
            className="bg-sand relative aspect-[4/5] w-full cursor-zoom-in touch-none overflow-hidden"
          >
            <Image
              key={p.code}
              src={p.image}
              alt={`${p.name} ${p.code} in ${p.metal}`}
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="absolute inset-0 size-full object-cover motion-safe:animate-[countin_0.9s_cubic-bezier(0.22,1,0.36,1)_both]"
            />
            {lens && (
              <span
                aria-hidden="true"
                className="border-ivory ring-gold/60 pointer-events-none absolute rounded-full border-4 shadow-[0_20px_50px_-10px_rgb(22_17_14/0.55)] ring-1"
                style={{
                  width: LENS,
                  height: LENS,
                  left: lens.x - LENS / 2,
                  top: lens.y - LENS / 2,
                  backgroundImage: `url(${p.image})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: `${bgW}px ${bgH}px`,
                  backgroundPosition: `${-(lens.x * ZOOM - LENS / 2)}px ${-(lens.y * ZOOM + cropY - LENS / 2)}px`,
                }}
              />
            )}
            {!lens && (
              <span
                aria-hidden="true"
                className="bg-ivory/90 text-ink pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-[0.62rem] tracking-[0.22em] whitespace-nowrap uppercase backdrop-blur-sm"
              >
                Move over the photo to look closer
              </span>
            )}
            <span className="bg-plum text-ivory absolute top-4 left-4 px-2.5 py-1 text-[0.62rem] tracking-[0.2em] uppercase">
              {p.code}
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow">
            Up close
          </p>
          <h2
            data-reveal
            className="font-display mt-4 text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] font-light"
          >
            See every <em className="text-gold-deep">stone & setting</em>
          </h2>

          <div
            key={s.code}
            className="motion-safe:animate-[countin_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <p className="text-gold-deep mt-10 text-[0.65rem] tracking-[0.28em] uppercase">
              {cat?.name} · {p.metal}
            </p>
            <h3 className="font-display mt-2 text-3xl md:text-4xl">{s.title}</h3>
            <p className="text-ink/65 mt-3 max-w-md leading-relaxed">{s.detail}</p>
          </div>

          <div role="tablist" aria-label="Signature pieces" data-reveal className="mt-8 flex gap-3">
            {signature.map((x, i) => {
              const q = byCode(x.code);
              const on = i === active;
              return (
                <button
                  key={x.code}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`${x.title}, ${x.code}`}
                  onClick={() => setActive(i)}
                  className={`relative aspect-[3/4] w-20 cursor-pointer overflow-hidden rounded-t-full transition-all duration-500 md:w-24 ${
                    on
                      ? "ring-gold ring-offset-ivory ring-2 ring-offset-4"
                      : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={q.image}
                    alt=""
                    width={PHOTO.width}
                    height={PHOTO.height}
                    sizes="6rem"
                    className="absolute inset-0 size-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                codesMessage([p.code], "I'd like to know about this piece:", byCode),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-plum text-ivory hover:bg-gold inline-flex items-center gap-3 px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300"
            >
              <WhatsAppIcon className="size-4" />
              Enquire about {p.code}
            </a>
            <a
              href="#catalogue"
              data-filter={p.category}
              className="group border-plum/30 hover:border-plum inline-flex items-center gap-3 border px-6 py-4 text-[0.72rem] font-medium tracking-[0.22em] uppercase transition-colors duration-300"
            >
              See the collection
              <ArrowIcon className="ease-lux size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
