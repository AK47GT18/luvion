import type { Metadata } from "next";
import { FullPageError } from "@/components/FullPageError";

export const metadata: Metadata = {
  title: "Unauthorized (401)",
  robots: { index: false, follow: false },
};

export default function UnauthorizedPage() {
  return (
    <FullPageError
      code="401"
      label="Error 401 · Unauthorized"
      title="Authentication is required."
      description="You need valid credentials to access this resource. Return to the Luvion homepage or contact our Area 33 team if you believe this is an error."
    />
  );
}
