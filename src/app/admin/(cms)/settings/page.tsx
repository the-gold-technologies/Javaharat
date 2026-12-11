import type { Metadata } from "next";
import { getAdminProfile, requireAdmin } from "@/lib/auth/admin";
import { PageHeader } from "../../components/ui";
import SettingsForm from "./SettingsForm";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();
  const profile = await getAdminProfile();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account"
        title="Admin Profile & Account Settings"
        description="Update your administrator credentials, email address, and dashboard security password."
      />
      <SettingsForm initialName={profile.name} initialEmail={profile.email} />
    </div>
  );
}
