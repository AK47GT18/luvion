"use client";

import { FullPageError } from "@/components/FullPageError";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-ink antialiased">
        <FullPageError
          code="500"
          label="Error 500 · Application Error"
          title="We hit a temporary roadblock."
          description="A critical error occurred while loading the application. Try again or contact Luvion Group on WhatsApp."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
