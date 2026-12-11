"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} style={{ animation: "pageEnter 280ms var(--ease-lux) both" }}>
      {children}
    </div>
  );
}
