import { site } from "@/data/site";

export const img = (code: string) => `/products/${code}.jpg`;

/** "Jvaharat by Govind Impex" */
export const brand = `${site.name} ${site.byline.replace(/^By/, "by")}`;
