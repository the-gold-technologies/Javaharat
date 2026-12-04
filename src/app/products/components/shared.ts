import { products } from "@/data/products";
import { site } from "@/data/site";

export const byCode = (code: string) => products.find((p) => p.code === code)!;

export const codesMessage = (codes: string[], intro: string) =>
  `Hello ${site.name}, ${intro}\n\n${codes
    .map((c) => `• ${byCode(c).name} (${c})`)
    .join("\n")}\n\nCould you share the price and availability?`;
