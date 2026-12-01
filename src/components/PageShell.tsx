import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ScrollEffects from "./ScrollEffects";
import SmoothScroll from "./SmoothScroll";

/**
 * Header, footer and page-wide motion for every route. Rendered per page (not in the
 * root layout) so the scroll effects re-run for each page's content after navigation.
 */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <SmoothScroll />
      <ScrollEffects />
    </>
  );
}
