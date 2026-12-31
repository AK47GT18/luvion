import type { Metadata } from "next";
import { Reveal, WordReveal } from "@/components/Reveal";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { RideEstimatorAndBooking } from "@/components/RideEstimatorAndBooking";
import { RIDE_PRICING } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Ride",
  description:
    "Book an electric motorcycle ride in Lilongwe at MK1,000 per km in mobility partnership with Vroom. Estimate your fare and book via WhatsApp.",
};

export default function BookARidePage() {
  return (
    <div className="pt-16">
      {/* 1. Architectural Ride Hero Strip */}
      <section className="border-b border-ink/10 bg-white bg-grid-light py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                03 / Book a Ride &bull; {RIDE_PRICING.serviceArea}
              </span>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
                <WordReveal text="Quiet electric rides across Lilongwe." />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                Travel across {RIDE_PRICING.serviceArea} at a clear rate of{" "}
                <strong className="text-ink">{RIDE_PRICING.rateDisplay}</strong>
                , delivered in mobility partnership with{" "}
                <strong className="text-ink">{RIDE_PRICING.partnerName}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-2 divide-x divide-ink/10 border border-ink/10 bg-white lg:col-span-5">
              <div className="p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Flat City Rate
                </span>
                <p className="mt-1.5 font-heading text-xl font-bold text-ink sm:text-2xl">
                  {RIDE_PRICING.rateDisplay}
                </p>
              </div>
              <div className="p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Partner
                </span>
                <p className="mt-1.5 font-heading text-xl font-bold text-accent sm:text-2xl">
                  {RIDE_PRICING.partnerName}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="group overflow-hidden rounded-xl border border-ink/10 lg:col-span-8">
              <PhotoPlaceholder
                src="/images/taili-saibei.jpg"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                label="Luvion × Vroom Electric Ride in Lilongwe"
                aspectClass="aspect-[16/9]"
                variant="ride"
                zoomOnHover
                className="rounded-none"
              />
            </div>
            <div className="group overflow-hidden rounded-xl border border-ink/10 lg:col-span-4">
              <PhotoPlaceholder
                src="/images/taili-leopard.jpg"
                sizes="(max-width: 1024px) 100vw, 33vw"
                label="Taili Electric Motorcycle — Lilongwe City Ride"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                variant="motorcycle"
                zoomOnHover
                className="rounded-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Fare Estimator & Booking Form */}
      <section className="bg-soft py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <RideEstimatorAndBooking />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
