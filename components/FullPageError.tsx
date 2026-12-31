import Link from "next/link";
import { LuvionLogoMark } from "./LogoPlaceholder";
import { LUVION_CONTACT } from "@/lib/constants";

interface FullPageErrorProps {
  code: string;
  label: string;
  title: string;
  description: string;
  onRetry?: () => void;
}

export function FullPageError({
  code,
  label,
  title,
  description,
  onRetry,
}: FullPageErrorProps) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col justify-between overflow-y-auto bg-white px-6 py-10 text-ink md:px-14 md:py-14">
      {/* Top Minimal Brand Mark & Error Tag (No Nav Buttons) */}
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between">
        <LuvionLogoMark tone="dark" className="h-10 w-auto sm:h-12" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
          {label}
        </span>
      </div>

      {/* Center Editorial Error Statement */}
      <div className="mx-auto my-auto w-full max-w-[1320px] py-16">
        <div className="max-w-2xl space-y-6">
          <p className="font-sans text-7xl font-semibold tracking-tight text-primary tabular-nums sm:text-9xl">
            {code}
          </p>
          <div className="h-[2px] w-16 bg-primary" />
          <h1 className="type-h1-page text-ink">{title}</h1>
          <p className="max-w-lg text-base leading-[1.7] text-ink-muted">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-3">
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="roll-group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[8px] bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                <span>Try again</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="arrow-turn h-3.5 w-3.5"
                >
                  <path d="M4.5 11.5L11.5 4.5" />
                  <path d="M5.5 4.5H11.5V10.5" />
                </svg>
              </button>
            ) : (
              <Link
                href="/"
                className="roll-group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[8px] bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
              >
                <span>Return Home</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="arrow-turn h-3.5 w-3.5"
                >
                  <path d="M4.5 11.5L11.5 4.5" />
                  <path d="M5.5 4.5H11.5V10.5" />
                </svg>
              </Link>
            )}

            <a
              href={LUVION_CONTACT.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-underline pb-1 text-sm font-medium text-ink transition-colors hover:text-primary"
            >
              WhatsApp {LUVION_CONTACT.phoneDisplay} &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Showroom Reference */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-ink-muted">
        <span>
          {LUVION_CONTACT.company} &bull; {LUVION_CONTACT.address}
        </span>
        <span>{LUVION_CONTACT.city}</span>
      </div>
    </div>
  );
}
