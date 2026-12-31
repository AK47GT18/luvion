import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { BlueCircleAction, EditorialLink } from "@/components/RollButton";
import { ServicesEditorialIndex } from "@/components/ServicesEditorialIndex";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import {
  KABAZA_STEPS,
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
  buildWhatsAppUrl,
} from "@/lib/constants";

import { KabazaStepIllustration } from "@/components/KabazaStepIllustration";

export const metadata: Metadata = {
  title: "Electric Mobility Services in Lilongwe",
  description:
    "Explore Luvion Group services in Lilongwe: 100% Electric Motorcycle ownership (MK4,500,000), Kabaza Management, and Vroom rides (MK1,000/km).",
  alternates: { canonical: "/services" },
};

const INCLUDED_HIGHLIGHTS = [
  "100% electric powertrain — zero petrol queues in Lilongwe",
  `${MOTORCYCLE_SPECS.topSpeed} ${MOTORCYCLE_SPECS.topSpeedUnit} top speed and up to ${MOTORCYCLE_SPECS.range} ${MOTORCYCLE_SPECS.rangeUnit} per charge*`,
  `${MOTORCYCLE_SPECS.chargeTime} overnight charge from a standard home socket*`,
  "Protective helmet, weatherproof raincoat, and wall charger included",
  "Kabaza Management with rider placement, operations, and signed agreement",
  `Clean city rides at ${RIDE_PRICING.rateDisplay} in partnership with ${RIDE_PRICING.partnerName}`,
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      {/* 1. Full-Section Edge-to-Edge Sub-Hero */}
      <section className="relative flex min-h-[58svh] w-full items-end overflow-hidden bg-primary pt-28 pb-14 sm:pb-20">
        <PhotoPlaceholder
          src="/images/taili-hero.jpg"
          priority
          sizes="100vw"
          label="Luvion Group Electric Motorcycle Showroom"
          aspectClass="absolute inset-0 h-full w-full"
          variant="hero"
          heroZoom
          className="rounded-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#4B5AB2]/95 via-[#4B5AB2]/70 to-[#151312]/55"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
                {LUVION_CONTACT.company} &bull; {LUVION_CONTACT.city}
              </p>
              <h1 className="type-h1-page mt-3 text-white">
                <WordReveal text="Our Services" baseDelay={30} stepDelay={70} />
              </h1>
            </div>
            <div className="flex flex-col items-start gap-5 md:items-end">
              <p className="max-w-sm text-sm leading-relaxed text-sky-text md:text-right">
                Own a 100% electric motorcycle, partner through Kabaza
                Management, or book clean city rides across Lilongwe with{" "}
                {RIDE_PRICING.partnerName}.
              </p>
              <BlueCircleAction
                href="/book-a-ride"
                label="Book a ride"
                tone="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Typographic Services Index */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
        <Reveal variant="scale">
          <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
                {LUVION_CONTACT.slogan}
              </p>
              <h2 className="type-h2 mt-2 text-ink">
                Three ways to move{" "}
                <span className="text-primary">in Lilongwe.</span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-ink-muted lg:ml-auto">
                Every service is supported directly by our team at{" "}
                {LUVION_CONTACT.address}, with fast WhatsApp onboarding on{" "}
                {LUVION_CONTACT.phoneDisplay}.
              </p>
            </div>
          </div>

          <ServicesEditorialIndex />
        </Reveal>
      </section>

      {/* 3. Detailed Breakdown: Electric Motorcycle Ownership */}
      <section className="bg-soft/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="left">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Personal Ownership &bull; {MOTORCYCLE_SPECS.priceDisplay}
                </p>
                <h2 className="type-h2 text-ink">
                  Taili Electric{" "}
                  <span className="text-primary">Specifications</span>
                </h2>
                <p className="text-sm leading-[1.7] text-ink-muted sm:text-base">
                  Complete 100% electric motorcycle package ready for daily
                  Lilongwe commuting—with protective helmet, weatherproof
                  raincoat, and standard home wall charger included.
                </p>
                <div className="pt-2">
                  <BlueCircleAction
                    href="/motorcycle"
                    label="View full motorcycle page"
                  />
                </div>
              </div>

              <div className="space-y-10 lg:col-span-7">
                {MOTORCYCLE_SPECS.technicalSpecs.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      {group.category}
                    </h3>
                    <div className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
                      {group.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                        >
                          <span className="text-sm text-ink-muted">
                            {item.label}
                          </span>
                          <span className="text-sm font-semibold text-ink sm:text-right">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Detailed Breakdown: Kabaza Management (Unboxed 5-Column Sequence) */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="curtain">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Commercial Fleet Program
                </p>
                <h2 className="type-h2 mt-2 text-ink">
                  How Kabaza Management{" "}
                  <span className="text-primary">works.</span>
                </h2>
              </div>
              <EditorialLink
                href="/kabaza-management"
                label="Open Kabaza Management"
              />
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {KABAZA_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="group flex flex-col gap-4 border-t-2 border-primary pt-5"
                >
                  <div className="overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <KabazaStepIllustration
                      step={item.step}
                      className="aspect-[4/3] w-full"
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Step {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Detailed Breakdown: Vroom Rides + Everything Included (Unboxed) */}
      <section className="bg-soft/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="right">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  {RIDE_PRICING.partnerName} &bull; {RIDE_PRICING.rateDisplay}
                </p>
                <h2 className="type-h2 text-ink">
                  On-demand rides across{" "}
                  <span className="text-primary">{RIDE_PRICING.serviceArea}.</span>
                </h2>
                <p className="text-sm leading-[1.7] text-ink-muted sm:text-base">
                  Book clean, quiet electric rides at the published rate of{" "}
                  <strong className="font-semibold text-ink">
                    {RIDE_PRICING.rateDisplay}
                  </strong>
                  . For example, a 5 km trip at the published rate is MK5,000
                  before any applicable extras. Estimate your distance online and
                  confirm directly via WhatsApp.
                </p>
                <div className="pt-2">
                  <BlueCircleAction
                    href="/book-a-ride"
                    label="Estimate & book a ride"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Included Across Luvion
                </p>
                <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
                  {INCLUDED_HIGHLIGHTS.map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-3.5 py-4 text-sm font-medium text-ink sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Local Presence Strip (Unboxed 3-Column) */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="border-t border-border-subtle pt-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Showroom
              </p>
              <h3 className="mt-2 font-sans text-xl font-semibold text-ink">
                Area 33 Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Visit us at {LUVION_CONTACT.address} to inspect the bike or
                review management terms in person.
              </p>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Direct Line
              </p>
              <h3 className="mt-2 font-sans text-xl font-semibold text-ink">
                WhatsApp First
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every enquiry and ride booking opens WhatsApp on{" "}
                {LUVION_CONTACT.phoneDisplay} with your exact details pre-filled.
              </p>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Mobility Partner
              </p>
              <h3 className="mt-2 font-sans text-xl font-semibold text-ink">
                Lilongwe &times; {RIDE_PRICING.partnerName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Clean electric rides across Lilongwe at{" "}
                {RIDE_PRICING.rateDisplay}, delivered in mobility partnership
                with {RIDE_PRICING.partnerName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Full-Bleed Bright-Blue CTA Banner */}
      <section className="w-full bg-primary text-white">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-8 px-5 py-20 md:flex-row md:items-end md:px-10 md:py-24">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
              {LUVION_CONTACT.slogan}
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Start your electric ride or Kabaza partnership today.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <BlueCircleAction
              href="/contact"
              label="Contact our team"
              tone="light"
            />
            <EditorialLink
              href={buildWhatsAppUrl(
                "Hello Luvion Group, I would like to learn more about your services."
              )}
              label="Chat on WhatsApp"
              tone="light"
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
}
