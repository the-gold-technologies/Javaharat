/**
 * Admin session token: `<payload>.<HMAC-SHA256>` (base64url), kept in an httpOnly cookie.
 * Uses Web Crypto only, so it runs in both `proxy.ts` and server code.
 *
 * The signing key includes ADMIN_PASSWORD, so changing the password signs everyone out.
 */
export const SESSION_COOKIE = "jv_admin";
export const SESSION_HOURS = 12;

type Payload = { u: string; exp: number };

const enc = new TextEncoder();

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

const fromB64url = (s: string) =>
  Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

/** Null when admin login isn't configured: then nobody can sign in. */
function secretMaterial() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  const password = process.env.ADMIN_PASSWORD;
  if (!secret || secret.length < 32 || !password) return null;
  return `${secret}\u0000${password}`;
}

export const authConfigured = () =>
  secretMaterial() != null && !!process.env.ADMIN_EMAIL?.trim().toLowerCase();

async function hmacKey() {
  const material = secretMaterial();
  if (!material) return null;
  return crypto.subtle.importKey(
    "raw",
    enc.encode(material),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function createSessionToken(username: string) {
  const key = await hmacKey();
  if (!key) throw new Error("Admin login is not configured.");
  const payload: Payload = { u: username, exp: Date.now() + SESSION_HOURS * 3600_000 };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

/** The signed-in username, or null for a missing, forged or expired token. */
export async function verifySessionToken(token: string | undefined | null) {
  if (!token) return null;
  const key = await hmacKey();
  const [body, sig] = token.split(".");
  if (!key || !body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", key, fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Payload;
    if (typeof p.exp !== "number" || p.exp < Date.now()) return null;
    if (p.u !== process.env.ADMIN_EMAIL?.trim().toLowerCase()) return null;
    return p.u;
  } catch {
    return null;
  }
}
