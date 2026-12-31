import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { KabazaStepsPinned } from "@/components/KabazaStepsPinned";
import { KabazaEnquiryForm } from "@/components/KabazaEnquiryForm";
import { MOTORCYCLE_SPECS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kabaza Management",
  description:
    "Buy a Luvion electric motorcycle, sign a management agreement, and let Luvion handle the rider, daily operations, and collections while paying agreed monthly returns.",
};

export default function KabazaManagementPage() {
  return (
    <div className="pt-16">
      {/* 1. Architectural Hero Split */}
      <section className="border-b border-ink/10 bg-white bg-grid-light py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                02 / Kabaza Management
              </span>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
                <WordReveal text="Own the motorcycle. We run the operations." />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                Buy a Luvion electric motorcycle ({MOTORCYCLE_SPECS.priceDisplay}
                ), sign a management agreement, and Luvion handles the rider,
                daily operations, and collections — paying you agreed monthly
                returns.
              </p>

              <div className="mt-8 grid grid-cols-1 divide-y divide-ink/10 border border-ink/10 bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    01 &bull; Operations
                  </span>
                  <p className="mt-1.5 font-heading text-base font-bold text-ink">
                    Rider &amp; Daily Collections
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Luvion handles rider placement, daily operations, and
                    collections.
                  </p>
                </div>
                <div className="p-5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    02 &bull; Agreement
                  </span>
                  <p className="mt-1.5 font-heading text-base font-bold text-ink">
                    Agreed Monthly Returns
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Clear management agreement detailing owner terms and
                    payouts.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-xl border border-ink/12 bg-soft">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-white/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-white/60"
                />
                <PhotoPlaceholder
                  src="/images/taili-rhino.jpg"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  label="Kabaza Management — Taili Electric Motorcycle"
                  aspectClass="aspect-[4/3]"
                  variant="kabaza"
                  zoomOnHover
                  className="rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pinned Kabaza Steps Section */}
      <KabazaStepsPinned />

      {/* 3. Enquiry Form Split */}
      <section className="bg-soft py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-4 lg:col-span-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Get Started
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Request the management agreement details
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Send your details to our Lilongwe team on WhatsApp. We will
                walk through the management agreement terms and schedule a visit
                at Area 33 if you would like to inspect the bikes in person.
              </p>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <KabazaEnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
