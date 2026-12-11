import "server-only";
import sharp, { type OutputInfo } from "sharp";

/**
 * Every image uploaded through the CMS goes through here before Cloudinary: it is turned
 * upright, resized, stripped of metadata and converted to WebP, then the quality is lowered
 * step by step until the file fits its KB budget.
 */
export const imageKinds = {
  /** Product photos: the site shows them in 2:3 portrait, at most ~1066 px wide. */
  product: { maxWidth: 1200, maxHeight: 1800, maxKB: 250 },
  /** Social share image: the 1200×630 size Facebook, WhatsApp, X and LinkedIn use. */
  og: { width: 1200, height: 630, maxKB: 200 },
} as const;
export type ImageKind = keyof typeof imageKinds;

const QUALITIES = [82, 76, 70, 64, 58, 52, 46];
const MIN_SIDE = 400;

export async function compressToWebp(input: Buffer, kind: ImageKind) {
  const spec = imageKinds[kind];
  const source = sharp(input, { failOn: "error", limitInputPixels: 100_000_000 }).rotate();
  const meta = await source.metadata();
  if (!meta.width || !meta.height) throw new Error("Not a readable image.");
  if (Math.min(meta.width, meta.height) < MIN_SIDE)
    throw new Error(
      `The photo is too small (${meta.width}×${meta.height}); use at least ${MIN_SIDE} px.`,
    );

  const encode = (scale: number, quality: number) => {
    const img = source.clone();
    if ("width" in spec) {
      img.resize(Math.round(spec.width * scale), Math.round(spec.height * scale), {
        fit: "cover",
        position: "attention",
      });
    } else {
      img.resize(Math.round(spec.maxWidth * scale), Math.round(spec.maxHeight * scale), {
        fit: "inside",
        withoutEnlargement: true,
      });
    }
    return img
      .webp({ quality, effort: 5, smartSubsample: true })
      .toBuffer({ resolveWithObject: true });
  };

  const budget = spec.maxKB * 1024;
  let best: Awaited<ReturnType<typeof encode>> | null = null;
  // Lower the quality first; only if that is not enough, make the image smaller.
  for (const scale of [1, 0.85, 0.7]) {
    for (const q of QUALITIES) {
      const out = await encode(scale, q);
      if (!best || out.data.length < best.data.length) best = out;
      if (out.data.length <= budget) return result(out, meta.size ?? input.length);
    }
  }
  return result(best!, meta.size ?? input.length);
}

function result(out: { data: Buffer; info: OutputInfo }, originalBytes: number) {
  return {
    data: out.data,
    width: out.info.width,
    height: out.info.height,
    bytes: out.data.length,
    originalBytes,
  };
}
