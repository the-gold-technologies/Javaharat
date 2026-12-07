"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { PHOTO } from "@/data/products";
import { ArrowIcon } from "./icons";

/**
 * Advances `index` every `every` ms while `box` is on screen. Skipped for a single
 * photo, for visitors who prefer reduced motion, and once `paused` is true.
 */
function useAutoSlide(
  count: number,
  box: RefObject<HTMLElement | null>,
  { every, delay = 0, paused = false }: { every: number; delay?: number; paused?: boolean },
) {
  const [index, setIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || count < 2) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [box, count]);

  useEffect(() => {
    if (!onScreen || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      setIndex((i) => (i + 1) % count);
      timer = setInterval(() => setIndex((i) => (i + 1) % count), every);
    }, every + delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [onScreen, paused, count, every, delay]);

  return [index, setIndex] as const;
}

/** Stacked photos that cross-fade; the active one is fully opaque. */
function Slides({
  images,
  index,
  alt,
  sizes,
  className = "transition-opacity duration-1000 ease-in-out",
}: {
  images: string[];
  index: number;
  alt: (i: number) => string;
  sizes: string;
  className?: string;
}) {
  return images.map((src, i) => (
    <Image
      key={src}
      src={src}
      alt={alt(i)}
      width={PHOTO.width}
      height={PHOTO.height}
      sizes={sizes}
      aria-hidden={i !== index}
      className={`absolute inset-0 size-full object-cover ${
        i === index ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  ));
}

/**
 * Photo area of a catalogue card. Sits inside the card's button, so it has no
 * controls of its own — it slides by itself and shows which photo is up.
 * `stagger` offsets the timing so neighbouring cards don't change in unison.
 */
export function CardPhotos({
  images,
  sizes,
  stagger = 0,
}: {
  images: string[];
  sizes: string;
  stagger?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [index] = useAutoSlide(images.length, box, { every: 5000, delay: (stagger % 4) * 1000 });

  return (
    <div ref={box} className="absolute inset-0">
      <Slides
        images={images}
        index={index}
        alt={() => ""}
        sizes={sizes}
        className="transition-[opacity,scale] duration-[1s,1.2s] ease-[ease-in-out,var(--ease-lux)] group-hover:scale-[1.06]"
      />
      {images.length > 1 && (
        <span aria-hidden="true" className="absolute top-4 right-3 flex gap-1.5">
          {images.map((src, i) => (
            <span
              key={src}
              className={`h-1.5 rounded-full shadow-sm transition-all duration-500 ${
                i === index ? "bg-ivory w-4" : "bg-ivory/55 w-1.5"
              }`}
            />
          ))}
        </span>
      )}
    </div>
  );
}

/**
 * Quick-view gallery. Slides by itself until the visitor picks a photo. Hands back
 * two pieces through `children` so the dialog can lay them out: `photo` (the image
 * with previous/next arrows, filling its positioned container) and `thumbs` (a strip
 * to pick a photo, kept off the image so it never covers the piece; null for one photo).
 */
export function QuickViewGallery({
  images,
  alt,
  children,
}: {
  images: string[];
  alt: string;
  children: (parts: { photo: ReactNode; thumbs: ReactNode }) => ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const [index, setIndex] = useAutoSlide(images.length, box, { every: 6000, paused: touched });
  const many = images.length > 1;

  const go = (i: number) => {
    setTouched(true);
    setIndex((i + images.length) % images.length);
  };

  const photo = (
    <div
      ref={box}
      role={many ? "region" : undefined}
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={many ? `Photos of ${alt}` : undefined}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      className="absolute inset-0"
    >
      <Slides
        images={images}
        index={index}
        alt={(i) => (many ? `${alt} — photo ${i + 1} of ${images.length}` : alt)}
        sizes="(min-width: 768px) 32rem, 94vw"
      />

      {many && (
        <>
          {[
            { label: "Previous photo", to: index - 1, side: "left-3", flip: "rotate-180" },
            { label: "Next photo", to: index + 1, side: "right-3", flip: "" },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => go(b.to)}
              aria-label={b.label}
              className={`bg-ivory/85 text-ink hover:bg-ivory absolute top-1/2 ${b.side} grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full backdrop-blur-sm transition-colors`}
            >
              <ArrowIcon className={`size-4 ${b.flip}`} />
            </button>
          ))}

          {/* Announce only the visitor's own changes, not the automatic ones */}
          <p aria-live="polite" className="sr-only">
            {touched && `Photo ${index + 1} of ${images.length}`}
          </p>
        </>
      )}
    </div>
  );

  const thumbs = many && (
    <div className="flex gap-2.5">
      {images.map((src, i) => (
        <button
          key={src}
          type="button"
          onClick={() => go(i)}
          aria-label={`Show photo ${i + 1} of ${images.length}`}
          aria-current={i === index}
          className={`bg-sand relative h-20 w-14 cursor-pointer overflow-hidden border-2 transition-all duration-300 ${
            i === index
              ? "border-plum opacity-100"
              : "border-transparent opacity-60 hover:opacity-100"
          }`}
        >
          <Image src={src} alt="" fill sizes="56px" className="object-cover" />
        </button>
      ))}
    </div>
  );

  return children({ photo, thumbs });
}
