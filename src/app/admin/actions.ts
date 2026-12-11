"use server";

import { revalidatePath, updateTag } from "next/cache";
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
import { slugifyCategory, type Category } from "@/data/products";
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
  const [products, pages, categories] = await Promise.all([
    db.product.findMany({ where: { images: { hasSome: urls } }, select: { images: true } }),
    db.pageSeo.findMany({ where: { ogImage: { in: urls } }, select: { ogImage: true } }),
    db.category.findMany({ where: { cover: { in: urls } }, select: { cover: true } }),
  ]);
  const inUse = new Set([
    ...products.flatMap((p) => p.images),
    ...pages.map((p) => p.ogImage),
    ...categories.map((c) => c.cover),
  ]);
  await destroyImages(urls.filter((u) => !inUse.has(u)));
}

/* ---------------------------------- Auth ---------------------------------- */

export async function login(_: FormState, form: FormData): Promise<FormState> {
  if (!authConfigured())
    return {
      error: "Admin login is not set up: add ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET.",
      at: Date.now(),
    };

  const ip = await clientAddress();
  const wait = lockedFor(ip);
  if (wait)
    return {
      error: `Too many attempts. Try again in ${wait} minute${wait > 1 ? "s" : ""}.`,
      at: Date.now(),
    };

  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email) return { error: "Please enter your email address.", at: Date.now() };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { error: "Please enter a valid email address.", at: Date.now() };
  if (!password) return { error: "Please enter your password.", at: Date.now() };

  if (!(await credentialsMatch(email, password))) {
    recordFailure(ip);
    return { error: "Wrong email or password.", at: Date.now() };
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
    if (p.menuFeatured) {
      await db.product.updateMany({
        where: { category: p.category, ...(id ? { id: { not: id } } : {}) },
        data: { menuFeatured: false },
      });
    }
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
        error: `Another piece already uses the code ${p.code}.`,
        at: Date.now(),
      };
    return {
      error: "Could not save this product. Please check your connection and try again.",
      at: Date.now(),
    };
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

/** Chooses a product as the cover photo for its collection in the header's Products dropdown. */
export async function setMenuFeatured(id: string) {
  await requireAdmin();
  const target = await db.product.findUnique({ where: { id } });
  if (!target) return;
  const next = !target.menuFeatured;
  await db.$transaction([
    db.product.updateMany({
      where: { category: target.category },
      data: { menuFeatured: false },
    }),
    db.product.update({
      where: { id },
      data: { menuFeatured: next },
    }),
  ]);
  await log(
    next
      ? `Set ${target.code} as menu cover for ${target.category}`
      : `Cleared menu cover ${target.code}`,
  );
  updateTag(CMS_TAG);
  revalidatePath("/admin/products");
  revalidatePath("/admin");
}

/* ------------------------------- Collections ------------------------------ */

export async function createCategory(
  rawName: string,
): Promise<{ ok: true; category: Category } | { ok: false; error: string }> {
  await requireAdmin();
  const name = rawName.trim().replace(/\s+/g, " ");
  const id = slugifyCategory(name);
  if (name.length < 2 || name.length > 40 || !/^[a-z0-9][a-z0-9-]{1,39}$/.test(id)) {
    return { ok: false, error: "Enter a collection name of 2–40 characters." };
  }
  const existing = await db.category.findUnique({ where: { id } });
  if (existing) return { ok: false, error: `Collection “${existing.name}” already exists.` };

  const last = await db.category.aggregate({ _max: { position: true } });
  const row = await db.category.create({
    data: { id, name, position: (last._max.position ?? -1) + 1 },
  });
  await log(`Added collection ${name}`);
  updateTag(CMS_TAG);
  return { ok: true, category: { id: row.id, name: row.name, line: row.line, cover: row.cover } };
}

export async function deleteCategory(
  id: string,
  deleteProducts = false,
): Promise<
  { ok: true; unassigned: number; deletedProducts: number } | { ok: false; error: string }
> {
  await requireAdmin();
  const total = await db.category.count();
  if (total <= 1) return { ok: false, error: "At least one collection is required." };

  const row = await db.category.findUnique({ where: { id } });
  if (!row) return { ok: false, error: "Collection not found." };

  if (deleteProducts) {
    const victims = await db.product.findMany({
      where: { category: id },
      select: { images: true },
    });
    await db.$transaction([
      db.product.deleteMany({ where: { category: id } }),
      db.category.delete({ where: { id } }),
    ]);
    await log(
      victims.length > 0
        ? `Deleted collection ${row.name} and ${victims.length} product${victims.length === 1 ? "" : "s"}`
        : `Deleted collection ${row.name}`,
    );
    updateTag(CMS_TAG);
    await cleanUpImages([row.cover, ...victims.flatMap((v) => v.images)]);
    return { ok: true, unassigned: 0, deletedProducts: victims.length };
  }

  const inUse = await db.product.count({ where: { category: id } });
  await db.$transaction([
    db.product.updateMany({
      where: { category: id },
      data: { category: "", menuFeatured: false },
    }),
    db.category.delete({ where: { id } }),
  ]);

  await log(
    inUse > 0
      ? `Deleted collection ${row.name} (${inUse} product${inUse === 1 ? "" : "s"} unassigned)`
      : `Deleted collection ${row.name}`,
  );
  updateTag(CMS_TAG);
  await cleanUpImages([row.cover]);
  return { ok: true, unassigned: inUse, deletedProducts: 0 };
}

/* ----------------------------------- SEO ---------------------------------- */

export async function savePageSeo(page: string, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  if (!isPageKey(page)) return { error: "Unknown page.", at: Date.now() };
  const parsed = parseSeo(form);
  if (!parsed.ok)
    return { errors: parsed.errors, error: "Please fix the highlighted fields.", at: Date.now() };

  const data = parsed.data;
  try {
    const before = await db.pageSeo.findUnique({ where: { page }, select: { ogImage: true } });
    await db.pageSeo.upsert({ where: { page }, create: { page, ...data }, update: data });
    await log(`Updated SEO — ${pageInfo[page].label} page`);

    updateTag(CMS_TAG);
    if (before?.ogImage && before.ogImage !== data.ogImage) await cleanUpImages([before.ogImage]);
  } catch {
    return {
      error: "Could not save SEO settings. Please check your connection and try again.",
      at: Date.now(),
    };
  }
  redirect(`/admin/seo?saved=${encodeURIComponent(pageInfo[page].label)}`);
}
