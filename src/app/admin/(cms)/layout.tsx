import { Suspense, type ReactNode } from "react";
import AdminNav from "./AdminNav";
import PageTransition from "../components/PageTransition";

/** Every CMS page reads the session and the database at request time. */
export const instant = false;

export default function CmsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lg:flex">
      <AdminNav />
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <Suspense
            fallback={
              <div className="grid h-[50vh] place-items-center" aria-busy="true">
                <span className="border-gold size-8 animate-spin rounded-full border-2 border-t-transparent" />
                <span className="sr-only">Loading…</span>
              </div>
            }
          >
            <PageTransition>{children}</PageTransition>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
