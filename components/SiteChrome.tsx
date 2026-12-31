"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TopProgressBar } from "./TopProgressBar";
import { PageTransition } from "./PageTransition";

const ERROR_ROUTES = new Set(["/401", "/403", "/404", "/500"]);

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isErrorRoute = ERROR_ROUTES.has(pathname);

  if (isErrorRoute) {
    return <main className="min-h-screen flex-1">{children}</main>;
  }

  return (
    <>
      <TopProgressBar />
      <Header />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </>
  );
}
