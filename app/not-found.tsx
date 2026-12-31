import type { Metadata } from "next";
import { FullPageError } from "@/components/FullPageError";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <FullPageError
      code="404"
      label="Error 404 · Not Found"
      title="This road doesn't exist."
      description="The page you're looking for may have moved or the URL was mistyped. Return to the Luvion homepage to explore electric motorcycles, Kabaza management, or Vroom rides."
    />
  );
}
