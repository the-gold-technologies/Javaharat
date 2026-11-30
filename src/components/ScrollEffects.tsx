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
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 1.3,
            ease: "power3.out",
            stagger: 0.1,
            overwrite: true,
          }),
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.15") * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // Recalculate once images have laid out.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    });

    // A reload always starts at the hero: drop any #section from the URL and ignore the
    // browser's remembered scroll position. Opening a link like /#catalogue still lands on
    // that section — pinned sections add scroll distance after the browser has already
    // jumped there, so we re-scroll once ScrollTrigger has laid everything out.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const nav = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    const reloaded = nav?.type === "reload";
    if (reloaded && window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    const scrollToStart = () => {
      const id = reloaded ? "" : decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el ?? 0, { immediate: true, force: true });
      else
        window.scrollTo({
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
          behavior: "instant",
        });
    };
    scrollToStart();
    ScrollTrigger.addEventListener("refresh", scrollToStart);
    const stop = () => ScrollTrigger.removeEventListener("refresh", scrollToStart);
    // Only for the initial load; user scrolling afterwards takes over.
    const t = window.setTimeout(stop, 3000);
    const stopOnInput = () => stop();
    window.addEventListener("wheel", stopOnInput, { once: true, passive: true });
    window.addEventListener("pointerdown", stopOnInput, { once: true, passive: true });
    window.addEventListener("keydown", stopOnInput, { once: true });
    return () => {
      window.clearTimeout(t);
      stop();
      window.removeEventListener("wheel", stopOnInput);
      window.removeEventListener("pointerdown", stopOnInput);
      window.removeEventListener("keydown", stopOnInput);
    };
  });

  return null;
}
