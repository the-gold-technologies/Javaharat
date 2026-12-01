"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const GOLD = "linear-gradient(100deg,#8c6a30 0%,#d6bd8a 28%,#f6e7c4 46%,#d6bd8a 64%,#8c6a30 100%)";

/**
 * Cormorant's J drops 0.243em below the baseline. So every letter shares one
 * bottom line, the J is scaled (0.725 / 0.868 = 0.835, uniform, no distortion)
 * so it runs from the baseline to the top of the h, pivoting on its top-left
 * serif so it still starts on the column edge.
 * Origin: x = 0.12em paint padding + 0.04em side bearing; y = 0.7085em line top
 * to baseline (line-height 0.78, ascent 0.924, descent 0.287) + 0.243em descender.
 * Using CSS translate/scale (not transform) so GSAP's rise-in still composes.
 */
const LETTER_FIX: Record<string, CSSProperties> = {
  J: {
    transformOrigin: "0.16em 0.9515em",
    scale: "0.835",
    translate: "0 -0.173em",
    // close the gap the narrower J leaves before the next letter
    marginRight: "-0.163em",
  },
};

/**
 * Full-width brand name used as a light watermark behind the footer.
 * - Font size is measured to fit the brand name edge to edge at any width
 *   (works for any name length once the real brand replaces the placeholder).
 * - Letters rise in as the footer scrolls into view.
 * - Each letter carries its own slice of one shared gradient so the gold reads
 *   as a single sweep (clipping text on a parent breaks in Safari once children
 *   are transformed). Each letter is padded so its whole glyph gets painted,
 *   and the line is nudged left so the J's serif sits on the column edge.
 */
export default function Wordmark({ text, className = "" }: { text: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const letters = text.split("");
  const n = letters.length;

  // Fit to width
  useLayoutEffect(() => {
    const box = root.current;
    const p = line.current;
    if (!box || !p) return;
    const fit = () => {
      p.style.fontSize = "100px";
      // offsetWidth = the letters' advance widths, so the first and last letters
      // land exactly on the box edges (the per-letter paint padding is ignored)
      const w = p.offsetWidth;
      if (w) p.style.fontSize = `${(100 * box.clientWidth) / w}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".wm-letter", {
          yPercent: 70,
          opacity: 0,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            // finish exactly at the page's max scroll, so every letter lands on the
            // baseline (with "bottom bottom" the last letters could stop short)
            end: "max",
            scrub: 0.8,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      // clip only the bottom (letters rise in from below); let overhangs like the J's tail show at the sides
      className={`pointer-events-none select-none [clip-path:inset(-50%_-50vw_0_-50vw)] ${className}`}
    >
      <p
        ref={line}
        className="font-display -ml-[0.04em] flex w-max text-[30vw] leading-[0.78] font-light tracking-[-0.03em] whitespace-nowrap"
      >
        {letters.map((ch, i) => (
          <span
            key={i}
            className="wm-letter -mx-[0.12em] -mb-[0.3em] inline-block bg-clip-text px-[0.12em] pb-[0.3em] text-transparent"
            style={{
              backgroundImage: GOLD,
              backgroundSize: `${n * 100}% 100%`,
              backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 50%`,
              ...(i === 0 ? LETTER_FIX[ch] : undefined),
            }}
          >
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
    </div>
  );
}
