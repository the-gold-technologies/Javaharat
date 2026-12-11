import type { Product } from "@/data/products";
import { site } from "@/data/site";

/** WhatsApp message asking about several pieces; `byCode` comes from `useCatalog()`. */
export const codesMessage = (codes: string[], intro: string, byCode: (code: string) => Product) =>
  `Hello ${site.name}, ${intro}\n\n${codes
    .map((c) => `• ${byCode(c).name} (${c})`)
    .join("\n")}\n\nCould you share the price and availability?`;
