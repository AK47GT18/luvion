import Link from "next/link";
import { LUVION_CONTACT } from "@/lib/constants";
import { LuvionLogoMark } from "./LogoPlaceholder";

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden border-t border-ink/10 bg-white pt-16 text-ink sm:pt-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Directory: Brand Column + 4 Clean Link Columns */}
        <div className="grid grid-cols-1 gap-12 pb-12 lg:grid-cols-12">
          {/* Left Brand & Address Column */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link href="/" className="w-fit">
              <LuvionLogoMark tone="dark" className="h-12 w-auto" />
            </Link>

            <div className="space-y-1 text-sm leading-relaxed text-ink/80">
              <p>{LUVION_CONTACT.address}</p>
              <p>{LUVION_CONTACT.city}</p>
              <a
                href={LUVION_CONTACT.phoneHref}
                className="inline-block pt-1 font-semibold text-ink transition-colors hover:text-accent tabular-nums"
              >
                {LUVION_CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={LUVION_CONTACT.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Luvion Group"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
              <a
                href={LUVION_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @theluviongroup"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={LUVION_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook @theluviongroup"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right 4 Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <p className="font-heading text-sm font-semibold text-ink">
                Company
              </p>
              <nav aria-label="Footer Company" className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Services
                </Link>
                <Link
                  href="/contact"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Contact
                </Link>
              </nav>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-ink">
                Mobility
              </p>
              <nav aria-label="Footer Mobility" className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/motorcycle"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Electric Motorcycle
                </Link>
                <Link
                  href="/kabaza-management"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Kabaza Management
                </Link>
                <Link
                  href="/book-a-ride"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Book a Ride (Vroom)
                </Link>
              </nav>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-ink">
                Social Media
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={LUVION_CONTACT.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  WhatsApp
                </a>
                <a
                  href={LUVION_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Instagram
                </a>
                <a
                  href={LUVION_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div>
              <p className="font-heading text-sm font-semibold text-ink">
                Legal
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/terms"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  href="/privacy"
                  className="w-fit text-sm text-ink/75 transition-colors hover:text-accent"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Divider + Single-Line Bottom Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 py-6 text-xs text-ink/75 sm:text-sm">
          <p className="font-medium text-ink">
            &copy; 2026 Luvion Group. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/terms" className="transition-colors hover:text-accent">
              Terms
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-accent">
              Privacy
            </Link>
          </div>

          <p>
            Developed by{" "}
            <a
              href="https://goldenhour265.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-2 transition-colors hover:text-ink"
            >
              Goldenhour
            </a>
          </p>
        </div>
      </div>

      {/* Signature Oversized Watermark Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <p className="-mb-4 font-heading text-[22vw] font-bold leading-[0.82] tracking-[-0.04em] text-[#0B5C99]/[0.06] sm:-mb-8 sm:text-[18vw] lg:text-[15.5rem]">
          Luvion
        </p>
      </div>
    </footer>
  );
}
