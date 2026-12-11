import "server-only";
import { createHash } from "node:crypto";

/**
 * Minimal Cloudinary client (no SDK) for CMS images: signed uploads and deletes.
 * Reads CLOUDINARY_CLOUD_NAME / _API_KEY / _API_SECRET / _FOLDER.
 */
export function cloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) return null;
  const folder = (process.env.CLOUDINARY_FOLDER?.trim() || "jvaharat").replace(/^\/+|\/+$/g, "");
  return { cloudName, apiKey, apiSecret, folder };
}

type Config = NonNullable<ReturnType<typeof cloudinaryConfig>>;

function requireConfig(): Config {
  const c = cloudinaryConfig();
  if (!c) throw new Error("Cloudinary is not configured (set CLOUDINARY_* in the environment).");
  return c;
}

/** Cloudinary's request signature: sorted `key=value` pairs joined by "&", plus the secret, SHA-1. */
export function sign(params: Record<string, string | number>, apiSecret: string) {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1")
    .update(toSign + apiSecret)
    .digest("hex");
}

const api = (c: Config, path: string) => `https://api.cloudinary.com/v1_1/${c.cloudName}/${path}`;
const now = () => Math.floor(Date.now() / 1000);

/** Uploads an (already compressed) image and returns its delivery URL. */
export async function uploadImage(file: Buffer, subfolder: string, filename: string) {
  const c = requireConfig();
  const params = { folder: `${c.folder}/${subfolder}`, timestamp: now() };
  const body = new FormData();
  for (const [k, v] of Object.entries(params)) body.set(k, String(v));
  body.set("api_key", c.apiKey);
  body.set("signature", sign(params, c.apiSecret));
  body.set("file", new Blob([new Uint8Array(file)], { type: "image/webp" }), filename);
  const res = await fetch(api(c, "image/upload"), { method: "POST", body });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Cloudinary upload failed (${res.status}) ${detail.slice(0, 200)}`);
  }
  const json = (await res.json()) as { secure_url: string; bytes: number };
  return { url: json.secure_url, bytes: json.bytes };
}

/** True for an image this site's Cloudinary account delivers (the only remote images we accept). */
export function isOwnImageUrl(url: string) {
  const c = cloudinaryConfig();
  return !!c && url.startsWith(`https://res.cloudinary.com/${c.cloudName}/image/upload/`);
}

/** Public id of one of our uploads, or null if the URL is not ours (or outside our folder). */
function publicIdOf(url: string, c: Config) {
  const prefix = `https://res.cloudinary.com/${c.cloudName}/image/upload/`;
  if (!url.startsWith(prefix)) return null;
  const id = url
    .slice(prefix.length)
    .replace(/^v\d+\//, "")
    .replace(/\.[a-z0-9]+$/i, "");
  return id.startsWith(`${c.folder}/`) ? id : null;
}

/** Deletes uploaded images that are no longer used. Best effort: failures are only logged. */
export async function destroyImages(urls: string[]) {
  const c = cloudinaryConfig();
  if (!c) return;
  const ids = [...new Set(urls.map((u) => publicIdOf(u, c)).filter((id) => id != null))];
  await Promise.all(
    ids.map(async (public_id) => {
      const params = { invalidate: "true", public_id, timestamp: now() };
      const body = new FormData();
      for (const [k, v] of Object.entries(params)) body.set(k, String(v));
      body.set("api_key", c.apiKey);
      body.set("signature", sign(params, c.apiSecret));
      try {
        const res = await fetch(api(c, "image/destroy"), { method: "POST", body });
        if (!res.ok) console.warn(`[cms] Could not delete ${public_id}: ${res.status}`);
      } catch (e) {
        console.warn(`[cms] Could not delete ${public_id}`, e);
      }
    }),
  );
}
