import type { Metadata } from "next";
import { Reveal, WordReveal } from "@/components/Reveal";
import { RideEstimatorAndBooking } from "@/components/RideEstimatorAndBooking";
import { BlueCircleAction, EditorialLink } from "@/components/RollButton";
import { ContactFaq } from "@/components/ContactFaq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import {
  LUVION_CONTACT,
  RIDE_PRICING,
  buildWhatsAppUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Vroom Electric Motorcycle Rides in Lilongwe",
  description:
    "Explore Vroom by Luvion, an electric motorcycle ride service in Lilongwe, Malawi. View published fares (MK1,000 per km) and book via WhatsApp.",
  alternates: { canonical: "/book-a-ride" },
};

export default function BookARidePage() {
  return (
    <div className="bg-soft/45 pt-24 text-ink">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Vroom Electric Motorcycle Rides",
            description:
              "On-demand 100% electric motorcycle rides across Lilongwe at MK1,000 per km in mobility partnership with Vroom.",
            path: "/book-a-ride",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Book a Ride (Vroom)", path: "/book-a-ride" },
          ]),
        ]}
      />
      {/* 1. Minimalistic Editorial Intro Header (No Images) */}
      <section className="mx-auto max-w-[1320px] px-5 pt-6 pb-10 md:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
              &bull; Book a Ride &bull; {RIDE_PRICING.serviceArea}
            </p>
            <h1 className="type-h1-page text-ink">
              <WordReveal
                text="Quiet electric rides across Lilongwe."
                baseDelay={40}
                stepDelay={65}
              />
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-[24px] text-ink-muted">
              Travel across {RIDE_PRICING.serviceArea} at a clear published rate
              of <strong className="text-ink">{RIDE_PRICING.rateDisplay}</strong>
              , delivered in mobility partnership with{" "}
              <strong className="text-ink">{RIDE_PRICING.partnerName}</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Minimalistic Fare Estimator & WhatsApp Booking */}
      <section className="mx-auto max-w-[1320px] px-5 py-8 md:px-10 md:py-12">
        <Reveal>
          <RideEstimatorAndBooking />
        </Reveal>
      </section>

      {/* 3. Contact Us Blend: Direct Showroom & Ride Support Metadata */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  Direct Dispatch &amp; Showroom
                </p>
                <h2 className="type-h2 mt-2 text-ink">
                  Need a custom route or group ride?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Reach our Area 33 dispatch desk directly by phone or WhatsApp
                  for multi-stop Lilongwe trips or showroom visits.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-2">
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    WhatsApp &amp; Phone
                  </p>
                  <a
                    href={LUVION_CONTACT.phoneHref}
                    className="mt-1 block text-[15px] leading-[24px] text-ink tabular-nums hover:text-primary"
                  >
                    {LUVION_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Social Media
                  </p>
                  <a
                    href={LUVION_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[15px] leading-[24px] text-ink hover:text-primary"
                  >
                    {LUVION_CONTACT.socialHandle}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Location
                  </p>
                  <p className="mt-1 text-[15px] leading-[24px] text-ink">
                    {LUVION_CONTACT.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">City</p>
                  <p className="mt-1 text-[15px] leading-[24px] text-ink">
                    {LUVION_CONTACT.city}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <ContactFaq />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Bright-Blue Editorial CTA */}
      <section className="w-full bg-primary text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 py-20 md:flex-row md:items-end md:px-10 md:py-24">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
              {LUVION_CONTACT.slogan}
            </p>
            <h2 className="type-h2 text-white">
              Ready to ride electric or own the Taili?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <BlueCircleAction
              href={buildWhatsAppUrl(
                "Hello Luvion Group, I would like to book an electric ride with Vroom in Lilongwe."
              )}
              label="Book via WhatsApp"
              tone="light"
              external
            />
            <EditorialLink
              href="/motorcycle"
              label="Explore Taili"
              tone="light"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
