import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { isMailConfigured } from "@/lib/mail";
import { Icons, PageHeader } from "../../components/ui";
import ContactsTable from "./ContactsTable";
import type { EnquiryStatus } from "./actions";

export const metadata: Metadata = { title: "Contacts" };

export default async function ContactsAdmin() {
  await requireAdmin();
  const rows = await db.contactEnquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  const mailReady = isMailConfigured();

  const enquiries = rows.map((r) => ({
    id: r.id,
    name: r.name,
    phone: r.phone,
    email: r.email,
    topic: r.topic,
    productCode: r.productCode,
    message: r.message,
    status: (r.status === "read" || r.status === "replied" ? r.status : "new") as EnquiryStatus,
    emailed: r.emailed,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Enquiries"
        title="Contacts"
        description="Customer enquiries submitted from the website contact form."
      />

      {!mailReady && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-900">
          <Icons.alert className="mt-0.5 size-4 shrink-0 text-amber-700" />
          <p>
            Email forwarding is not configured yet. Add{" "}
            <code className="font-mono text-xs">SMTP_HOST</code>,{" "}
            <code className="font-mono text-xs">SMTP_USER</code>, and{" "}
            <code className="font-mono text-xs">SMTP_PASS</code> (and optional{" "}
            <code className="font-mono text-xs">CONTACT_TO_EMAIL</code>) in{" "}
            <code className="font-mono text-xs">.env</code> to receive enquiries by email as well.
          </p>
        </div>
      )}

      <ContactsTable initial={enquiries} />
    </div>
  );
}
