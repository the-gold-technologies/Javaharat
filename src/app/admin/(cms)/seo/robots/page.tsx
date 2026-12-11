import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { getCrawlConfig } from "@/lib/cms/content";
import { PageHeader, ui } from "../../../components/ui";
import RobotsForm from "./RobotsForm";

export const metadata: Metadata = { title: "Sitemap & Robots.txt" };

export default async function RobotsAdminPage() {
  await requireAdmin();
  const initial = await getCrawlConfig();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="SEO"
        title="Sitemap & Robots.txt"
        description="Configure search engine crawler visibility, robots rules, and dynamic sitemap options."
        actions={
          <button
            type="submit"
            form="robots-form"
            className={`${ui.btn} ${ui.primary} px-7`}
          >
            Save changes
          </button>
        }
      />
      <RobotsForm initial={initial} />
    </div>
  );
}
