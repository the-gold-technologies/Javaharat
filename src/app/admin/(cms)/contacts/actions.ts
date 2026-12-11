"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";

export type EnquiryStatus = "new" | "read" | "replied";

const validStatuses = new Set<EnquiryStatus>(["new", "read", "replied"]);

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  await requireAdmin();
  if (!validStatuses.has(status)) return { ok: false, error: "Invalid status." };
  const row = await db.contactEnquiry.update({
    where: { id },
    data: { status },
    select: { name: true },
  });
  await db.activity.create({
    data: { text: `Marked enquiry from ${row.name} as ${status}` },
  });
  revalidatePath("/admin/contacts");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  const row = await db.contactEnquiry.delete({
    where: { id },
    select: { name: true },
  });
  await db.activity.create({
    data: { text: `Deleted enquiry from ${row.name}` },
  });
  revalidatePath("/admin/contacts");
  revalidatePath("/admin");
  return { ok: true };
}
