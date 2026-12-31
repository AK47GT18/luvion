import type { Metadata } from "next";
import { FullPageError } from "@/components/FullPageError";

export const metadata: Metadata = {
  title: "Access Forbidden (403)",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <FullPageError
      code="403"
      label="Error 403 · Forbidden"
      title="Access to this route is restricted."
      description="You do not have permission to view this page. Return to the Luvion homepage or message our Lilongwe team on WhatsApp."
    />
  );
}
