"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-fade relative">
      <div
        aria-hidden="true"
        className="movement-line movement-line-active pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-primary/70"
      />
      {children}
    </div>
  );
}
