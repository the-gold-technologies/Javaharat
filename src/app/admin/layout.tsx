import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { ToastProvider } from "./components/Toast";

export const metadata: Metadata = {
  title: { default: `${site.name} CMS`, template: `%s · ${site.name} CMS` },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="text-ink min-h-dvh bg-[#f7f3ee]">
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}
