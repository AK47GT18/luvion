"use client";

import { FullPageError } from "@/components/FullPageError";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <FullPageError
      code="500"
      label="Error 500 · Unexpected Error"
      title="Something went wrong on our end."
      description="An unexpected error interrupted this page. Try reloading the view or reach our Lilongwe team directly on WhatsApp."
      onRetry={reset}
    />
  );
}
