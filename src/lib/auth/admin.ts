import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_HOURS, createSessionToken, verifySessionToken } from "./session";

/** The signed-in admin, or null. */
export async function getAdmin() {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/**
 * Call at the top of every admin page, server action and route handler. `proxy.ts` also
 * guards /admin, but each entry point checks for itself, close to the data.
 */
export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

const digest = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function credentialsMatch(email: string, password: string) {
  const u = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const p = process.env.ADMIN_PASSWORD;
  if (!u || !p) return false;
  // Check both, always, so the timing doesn't reveal which one was wrong.
  const okUser = same(email.trim().toLowerCase(), u);
  const okPass = same(password, p);
  return okUser && okPass;
}

export async function startSession(email: string) {
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(email.trim().toLowerCase()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/* ---------- Login throttling: 5 failed attempts per address per 15 minutes ---------- */

const WINDOW_MS = 15 * 60_000;
const MAX_FAILS = 5;
const fails = new Map<string, { count: number; until: number }>();

export async function clientAddress() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
}

/** Minutes until this address may try again, or 0. */
export function lockedFor(ip: string) {
  const f = fails.get(ip);
  if (!f || f.until < Date.now()) return 0;
  return f.count >= MAX_FAILS ? Math.ceil((f.until - Date.now()) / 60_000) : 0;
}

export function recordFailure(ip: string) {
  const f = fails.get(ip);
  if (!f || f.until < Date.now()) fails.set(ip, { count: 1, until: Date.now() + WINDOW_MS });
  else f.count++;
}

export const clearFailures = (ip: string) => fails.delete(ip);
