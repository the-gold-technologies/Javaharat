import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { site } from "@/data/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline} | Rose Gold & 22K Gold Jewellery`,
    template: `%s | ${site.name} ${site.tagline}`,
  },
  description:
    "Cocktail rings and necklaces in 14K rose gold, and heritage necklaces in 22K yellow gold. Enquire on WhatsApp for price and availability.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, password managers…) inject
    // attributes on <html>/<body>, which React otherwise reports as a hydration issue.
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh" suppressHydrationWarning>
        <noscript>
          <style>{`[data-hero],[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
