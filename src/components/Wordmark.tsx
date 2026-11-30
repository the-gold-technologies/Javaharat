"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const GOLD = "linear-gradient(100deg,#8c6a30 0%,#d6bd8a 28%,#f6e7c4 46%,#d6bd8a 64%,#8c6a30 100%)";

/**
 * Full-width brand name used as a light watermark behind the footer.
 * - Font size is measured to fit the brand name edge to edge at any width
 *   (works for any name length once the real brand replaces the placeholder).
 * - Letters rise in as the footer scrolls into view.
 * - Each letter carries its own slice of one shared gradient so the gold reads
 *   as a single sweep (clipping text on a parent breaks in Safari once children
 *   are transformed).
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
      const w = p.scrollWidth;
      if (w) p.style.fontSize = `${(100 * box.clientWidth * 0.96) / w}px`;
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
            end: "bottom bottom",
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
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      <p
        ref={line}
        className="font-display mx-auto flex w-max text-[30vw] leading-[0.78] font-light tracking-[-0.03em] whitespace-nowrap"
      >
        {letters.map((ch, i) => (
          <span
            key={i}
            className="wm-letter inline-block bg-clip-text text-transparent"
            style={{
              backgroundImage: GOLD,
              backgroundSize: `${n * 100}% 100%`,
              backgroundPosition: `${n > 1 ? (i / (n - 1)) * 100 : 0}% 50%`,
            }}
          >
            {ch === " " ? " " : ch}
          </span>
        ))}
      </p>
    </div>
  );
}
