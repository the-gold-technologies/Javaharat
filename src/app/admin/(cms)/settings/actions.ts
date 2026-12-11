"use server";

import { revalidatePath } from "next/cache";
import {
  credentialsMatch,
  getAdminProfile,
  hashPassword,
  requireAdmin,
  startSession,
} from "@/lib/auth/admin";
import { db } from "@/lib/db";

export async function updateAdminProfile(input: {
  name: string;
  email: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<{ ok: true; message: string } | { ok: false; error: string }> {
  const currentAdminEmail = await requireAdmin();
  const name = input.name.trim().replace(/\s+/g, " ");
  const email = input.email.trim().toLowerCase();
  const wantsPasswordChange = Boolean(
    input.currentPassword || input.newPassword || input.confirmPassword,
  );

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Full name must be between 2 and 80 characters." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const profile = await getAdminProfile();
  const existing = await db.adminUser.findFirst();
  let nextPasswordHash = "";

  if (wantsPasswordChange) {
    if (!input.currentPassword) {
      return { ok: false, error: "Please enter your current password." };
    }
    const okCurrent = await credentialsMatch(currentAdminEmail, input.currentPassword);
    if (!okCurrent) {
      return { ok: false, error: "Current password is incorrect." };
    }
    if (input.newPassword.length < 6) {
      return { ok: false, error: "New password must be at least 6 characters." };
    }
    if (input.newPassword !== input.confirmPassword) {
      return { ok: false, error: "New password and confirmation do not match." };
    }
    nextPasswordHash = hashPassword(input.newPassword);
  } else if (existing) {
    nextPasswordHash = existing.passwordHash;
  } else {
    const envPass = process.env.ADMIN_PASSWORD;
    if (!envPass) {
      return { ok: false, error: "Admin password is not configured." };
    }
    nextPasswordHash = hashPassword(envPass);
  }

  const nextVersion =
    profile.tokenVersion + (wantsPasswordChange || email !== profile.email ? 1 : 0);

  if (existing) {
    await db.adminUser.update({
      where: { id: existing.id },
      data: {
        name,
        email,
        passwordHash: nextPasswordHash,
        tokenVersion: nextVersion,
      },
    });
  } else {
    await db.adminUser.create({
      data: {
        name,
        email,
        passwordHash: nextPasswordHash,
        tokenVersion: nextVersion,
      },
    });
  }

  await startSession(email, nextVersion);
  await db.activity.create({
    data: {
      text: wantsPasswordChange
        ? "Updated admin profile and password"
        : "Updated admin profile details",
    },
  });

  revalidatePath("/admin/settings");
  revalidatePath("/admin");

  return {
    ok: true,
    message: wantsPasswordChange
      ? "Profile and password updated."
      : "Administrator profile updated.",
  };
}
