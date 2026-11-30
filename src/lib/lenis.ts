import type Lenis from "lenis";

/** Shared Lenis instance (null until SmoothScroll mounts, or when reduced motion is on). */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;
