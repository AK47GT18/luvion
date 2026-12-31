import type { Metadata } from "next";
import { FullPageError } from "@/components/FullPageError";

export const metadata: Metadata = {
  title: "Server Error (500)",
  robots: { index: false, follow: false },
};

export default function ServerErrorPage() {
  return (
    <FullPageError
      code="500"
      label="Error 500 · Server Error"
      title="Something went wrong on our end."
      description="Our server encountered an unexpected condition. Return to the Luvion homepage or reach our Lilongwe team directly on WhatsApp."
    />
  );
}
