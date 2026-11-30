"use client";

import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

/**
 * Page-wide scroll effects:
 *  - [data-reveal]            fades/slides in when entering the viewport (batched → natural stagger)
 *  - [data-parallax="0.15"]   drifts vertically while scrolling past (value = strength)
 */
export default function ScrollEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 1.3, ease: "power3.out", stagger: 0.1, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.15") * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Recalculate once images have laid out.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    });

    // Pinned sections add scroll distance after the browser has already jumped to a
    // URL hash (e.g. reloading on /#gold), which leaves the page at the wrong spot.
    // Re-scroll to the target once ScrollTrigger has laid everything out.
    const toHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id && document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    };
    if (window.location.hash) {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      ScrollTrigger.addEventListener("refresh", toHash);
      const stop = () => ScrollTrigger.removeEventListener("refresh", toHash);
      // Only for the initial load; user scrolling afterwards takes over.
      const t = window.setTimeout(stop, 3000);
      return () => {
        window.clearTimeout(t);
        stop();
      };
    }
  });

  return null;
}
