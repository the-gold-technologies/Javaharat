"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { authConfigured } from "@/lib/auth/session";
import {
  clearFailures,
  clientAddress,
  credentialsMatch,
  endSession,
  lockedFor,
  recordFailure,
  requireAdmin,
  startSession,
} from "@/lib/auth/admin";
import { destroyImages } from "@/lib/cloudinary";
import { CMS_TAG } from "@/lib/cms/content";
import { isPageKey, pageInfo } from "@/lib/cms/types";
import { parseProduct, parseSeo, type FieldErrors } from "@/lib/cms/validate";
import { db } from "@/lib/db";

export type FormState = { error?: string; errors?: FieldErrors; message?: string; at?: number };

const log = (text: string) => db.activity.create({ data: { text } });

/** Deletes uploaded images nothing refers to any more (product photos and share images). */
async function cleanUpImages(candidates: string[]) {
  const urls = candidates.filter((u) => u.startsWith("https://"));
  if (!urls.length) return;
  const [products, pages] = await Promise.all([
    db.product.findMany({ where: { images: { hasSome: urls } }, select: { images: true } }),
    db.pageSeo.findMany({ where: { ogImage: { in: urls } }, select: { ogImage: true } }),
  ]);
  const inUse = new Set([...products.flatMap((p) => p.images), ...pages.map((p) => p.ogImage)]);
  await destroyImages(urls.filter((u) => !inUse.has(u)));
}

/* ---------------------------------- Auth ---------------------------------- */

export async function login(_: FormState, form: FormData): Promise<FormState> {
  if (!authConfigured())
    return {
      error: "Admin login is not set up: add ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET.",
    };

  const ip = await clientAddress();
  const wait = lockedFor(ip);
  if (wait)
    return { error: `Too many attempts. Try again in ${wait} minute${wait > 1 ? "s" : ""}.` };

  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");
  if (!credentialsMatch(email, password)) {
    recordFailure(ip);
    return { error: "Wrong email or password." };
  }
  clearFailures(ip);
  await startSession(email);

  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* -------------------------------- Products -------------------------------- */

export async function saveProduct(
  id: string | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  await requireAdmin();
  const parsed = parseProduct(form);
  if (!parsed.ok)
    return { errors: parsed.errors, error: "Please fix the highlighted fields.", at: Date.now() };
  const p = parsed.data;

  let removed: string[] = [];
  try {
    if (id) {
      const before = await db.product.findUnique({ where: { id } });
      if (!before) return { error: "This product no longer exists.", at: Date.now() };
      await db.product.update({ where: { id }, data: p });
      removed = before.images.filter((u) => !p.images.includes(u));
      await log(
        before.code === p.code
          ? `Updated ${p.code} — ${p.name}`
          : `Updated ${before.code} → ${p.code} — ${p.name}`,
      );
    } else {
      const last = await db.product.aggregate({ _max: { position: true } });
      await db.product.create({ data: { ...p, position: (last._max.position ?? -1) + 1 } });
      await log(`Added ${p.code} — ${p.name}`);
    }
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      return {
        errors: { code: `Another piece already uses the code ${p.code}.` },
        error: "Please fix the highlighted fields.",
        at: Date.now(),
      };
    throw e;
  }

  updateTag(CMS_TAG);
  await cleanUpImages(removed);
  redirect(`/admin/products?saved=${encodeURIComponent(p.code)}`);
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  const p = await db.product.findUnique({ where: { id } });
  if (p) {
    await db.product.delete({ where: { id } });
    await log(`Deleted ${p.code} — ${p.name}`);
    updateTag(CMS_TAG);
    await cleanUpImages(p.images);
  }
  redirect(`/admin/products${p ? `?deleted=${encodeURIComponent(p.code)}` : ""}`);
}

/** Moves a piece one place up (-1) or down (+1) in the site's display order. */
export async function moveProduct(id: string, by: -1 | 1) {
  await requireAdmin();
  const all = await db.product.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: { id: true, position: true },
  });
  const i = all.findIndex((p) => p.id === id);
  const j = i + by;
  if (i < 0 || j < 0 || j >= all.length) return;
  [all[i], all[j]] = [all[j], all[i]];
  await db.$transaction(
    all.flatMap((p, pos) =>
      p.position === pos
        ? []
        : [db.product.update({ where: { id: p.id }, data: { position: pos } })],
    ),
  );
  updateTag(CMS_TAG);
}

/* ----------------------------------- SEO ---------------------------------- */

export async function savePageSeo(page: string, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!isPageKey(page)) return { error: "Unknown page." };
  const parsed = parseSeo(form);
  if (!parsed.ok)
    return { errors: parsed.errors, error: "Please fix the highlighted fields.", at: Date.now() };

  const data = parsed.data;
  const before = await db.pageSeo.findUnique({ where: { page }, select: { ogImage: true } });
  await db.pageSeo.upsert({ where: { page }, create: { page, ...data }, update: data });
  await log(`Updated SEO — ${pageInfo[page].label} page`);

  updateTag(CMS_TAG);
  if (before?.ogImage && before.ogImage !== data.ogImage) await cleanUpImages([before.ogImage]);
  return { message: "SEO saved — it’s live on the site now.", at: Date.now() };
}
