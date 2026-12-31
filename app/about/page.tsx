import type { Metadata } from "next";
import Link from "next/link";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { RollButton } from "@/components/RollButton";
import { ContactFaq } from "@/components/ContactFaq";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
  buildWhatsAppUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Our story at Luvion Group — 100% electric motorcycles (72V, 80 km/h, up to 120 km range), Kabaza Management, and clean city rides with Vroom in Lilongwe, Malawi.",
};

const KEY_FIGURES = [
  { value: "72V", label: "Brushless Hub Motor" },
  {
    value: `${MOTORCYCLE_SPECS.topSpeed} ${MOTORCYCLE_SPECS.topSpeedUnit}`,
    label: "Top Electric Speed",
  },
  {
    value: `${MOTORCYCLE_SPECS.range} ${MOTORCYCLE_SPECS.rangeUnit}`,
    label: "Range Per Charge",
  },
  { value: "6–7 hrs", label: "Overnight Home Charge" },
];

const PILLARS = [
  {
    index: "01",
    title: "100% Electric Ownership",
    body: `Own a complete Taili electric motorcycle for ${MOTORCYCLE_SPECS.priceDisplay} — including protective helmet, weatherproof raincoat, and wall charger with zero fuel queues.`,
  },
  {
    index: "02",
    title: "Hands-Off Kabaza Management",
    body: "Place your motorcycle into our managed Lilongwe fleet. We handle rider placement, daily operations, and scheduled maintenance while you earn agreed monthly returns.",
  },
  {
    index: "03",
    title: `Clean City Rides × ${RIDE_PRICING.partnerName}`,
    body: `Book quiet, zero-emission city trips across Lilongwe at ${RIDE_PRICING.rateDisplay} in mobility partnership with ${RIDE_PRICING.partnerName}.`,
  },
];

const SPEC_TIMELINE = [
  {
    tag: "72V",
    text: "Direct-drive brushless hub motor delivering smooth, quiet torque for daily Lilongwe commutes and steep climbs.",
  },
  {
    tag: "80 km/h",
    text: "Top electric speed paired with front and rear hydraulic disc brakes, LED headlight, and digital speed display.",
  },
  {
    tag: "120 km",
    text: "Up to 120 km range per charge with a simple 6–7 hour overnight charge from a standard home wall socket.",
  },
  {
    tag: "MK4.5M",
    text: "Complete Electric Motorcycle package priced at MK4,500,000 — including protective helmet, raincoat, and charger.",
  },
  {
    tag: "Vroom",
    text: "Clean city rides across Lilongwe at MK1,000 per km in mobility partnership with Vroom, plus Kabaza Management.",
  },
];

const ESSENTIALS_ROW = [
  {
    src: "/images/taili-cutout.png",
    fit: "contain" as const,
    bgClass: "bg-ice",
    title: "Electric Motorcycle",
    subtitle: `${MOTORCYCLE_SPECS.priceDisplay} • 100% Electric`,
    href: "/motorcycle",
  },
  {
    src: "/images/taili-silver.jpg",
    fit: "cover" as const,
    bgClass: "bg-ice",
    title: "Included Riding Gear",
    subtitle: "Helmet, Raincoat & Charger",
    href: "/motorcycle",
  },
  {
    src: "/images/taili-rhino.jpg",
    fit: "cover" as const,
    bgClass: "bg-ice",
    title: "Kabaza Management",
    subtitle: "Rider, Ops & Monthly Returns",
    href: "/kabaza-management",
  },
  {
    src: "/images/taili-saibei.jpg",
    fit: "cover" as const,
    bgClass: "bg-ice",
    title: `Book a Ride × ${RIDE_PRICING.partnerName}`,
    subtitle: `${RIDE_PRICING.rateDisplay} in Lilongwe`,
    href: "/book-a-ride",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      {/* 1. Full-Bleed Editorial Sub-Hero (Bright Blue Backdrop + Light Blue Text) */}
      <section className="relative flex min-h-[64svh] w-full items-end overflow-hidden bg-primary pt-28 pb-14 md:pb-20">
        <PhotoPlaceholder
          src="/images/taili-hero-hd.jpg"
          priority
          sizes="100vw"
          label="Luvion Electric Motorcycle in Lilongwe"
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
                About Us &bull; {LUVION_CONTACT.city}
              </p>
              <h1 className="type-h1-page mt-3 text-white">
                <WordReveal
                  text="Clean electric mobility"
                  baseDelay={30}
                  stepDelay={55}
                />{" "}
                <span className="italic text-sky-text">
                  <WordReveal
                    text="built for Lilongwe."
                    baseDelay={180}
                    stepDelay={55}
                  />
                </span>
              </h1>
            </div>

            <div className="flex flex-col items-start gap-5 md:items-end">
              <p className="max-w-sm text-sm leading-relaxed text-sky-text md:text-right">
                At {LUVION_CONTACT.company}, we replace noisy petrol trips and
                fuel queues with quiet 72V electric motorcycles, Kabaza
                Management, and {RIDE_PRICING.partnerName} city rides.
              </p>
              <RollButton
                href="/services"
                label="Explore Services"
                variant="glass"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Hairline Stats Strip */}
      <section className="w-full border-y border-border-subtle bg-soft">
        <Reveal>
          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4 md:px-8 md:py-14">
            {KEY_FIGURES.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1.5 border-border-subtle md:border-r md:pr-6 md:last:border-r-0"
              >
                <span className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums md:text-5xl">
                  {item.value}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 3. Editorial Mission Statement (Bright Blue Ground + Light Blue Text) */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="rounded-[10px] bg-primary p-8 md:p-14">
            <div className="mx-auto max-w-4xl space-y-6">
              <blockquote className="type-statement text-white">
                “Our mission is to make fuel-free electric mobility practical
                for every rider in Lilongwe —{" "}
                <span className="text-sky-text">
                  combining dependable 72V range, transparent pricing, and
                  hands-on local support
                </span>{" "}
                from our Area 33 hub.”
              </blockquote>
              <div className="pt-2">
                <p className="text-base font-semibold text-white">
                  {LUVION_CONTACT.company}
                </p>
                <p className="text-sm text-lilac">
                  {LUVION_CONTACT.address} &middot; {LUVION_CONTACT.city}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Three Pillars of Luvion */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-10 md:px-10 md:py-16">
        <Reveal>
          <div className="mb-10 space-y-3">
            <h2 className="type-h2 text-ink">
              Three pillars{" "}
              <span className="italic text-ink-muted">of our mobility hub.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 80}>
              <div className="editorial-card group flex h-full flex-col justify-between gap-10 rounded-[10px] border border-border-subtle bg-white p-8 hover:border-ink/40 hover:bg-soft/60">
                <div className="flex items-center justify-between border-b border-border-subtle pb-5">
                  <span className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-border-subtle transition-colors duration-300 group-hover:bg-accent"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {pillar.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Our Story + Staggered Photos & 5-Row Spec Timeline */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Engineering &amp; Specs
              </p>
              <h2 className="type-h2 mt-3 text-ink">
                Built for daily{" "}
                <span className="italic text-ink-muted">Lilongwe roads.</span>
              </h2>

              <div className="mt-8 grid grid-cols-12 items-end gap-4">
                <div className="group col-span-7 overflow-hidden rounded-[10px] bg-ice">
                  <PhotoPlaceholder
                    src="/images/taili-silver.jpg"
                    sizes="(max-width: 1024px) 60vw, 24vw"
                    label="Taili Electric Motorcycle in Silver"
                    aspectClass="aspect-[3/4]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
                <div className="group col-span-5 overflow-hidden rounded-[10px] bg-ice">
                  <PhotoPlaceholder
                    src="/images/taili-orca.jpg"
                    sizes="(max-width: 1024px) 40vw, 18vw"
                    label="Taili Utility Floorboard"
                    aspectClass="aspect-[3/4]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
              {SPEC_TIMELINE.map((row) => (
                <div
                  key={row.tag}
                  className="grid grid-cols-12 items-baseline gap-4 py-6"
                >
                  <span className="col-span-3 font-mono text-base font-semibold text-ink tabular-nums sm:col-span-2 sm:text-lg">
                    {row.tag}
                  </span>
                  <p className="col-span-9 text-sm leading-relaxed text-ink-muted sm:col-span-10 sm:text-[15px]">
                    {row.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Four Clear Essentials Showcase */}
      <section className="border-t border-border-subtle bg-soft/60 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="mb-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="type-h2 text-ink">
                  Built around four{" "}
                  <span className="italic text-ink-muted">clear essentials.</span>
                </h2>
              </div>
              <div className="md:col-span-5">
                <p className="max-w-md text-sm leading-relaxed text-ink-muted md:ml-auto md:text-right">
                  From personal ownership and included safety gear to Kabaza
                  Management and city rides with {RIDE_PRICING.partnerName}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ESSENTIALS_ROW.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="editorial-card group flex flex-col gap-4 rounded-[10px] border border-border-subtle bg-white p-4 hover:border-ink/30"
                >
                  <div
                    className={`aspect-square overflow-hidden rounded-[8px] ${item.bgClass}`}
                  >
                    <PhotoPlaceholder
                      src={item.src}
                      fit={item.fit}
                      sizes="(max-width: 640px) 100vw, 25vw"
                      label={item.title}
                      aspectClass="h-full w-full"
                      variant="motorcycle"
                      zoomOnHover
                      className="rounded-none"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 px-1 pb-1">
                    <div>
                      <h3 className="font-heading text-base font-semibold text-ink transition-colors group-hover:text-accent">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-subtle text-ink transition-colors group-hover:border-accent group-hover:text-accent">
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
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="border-t border-border-subtle bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 md:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  FAQ
                </p>
                <h2 className="type-h2 mt-2 text-ink">
                  Frequently asked{" "}
                  <span className="text-ink-muted">questions.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Answers on pricing, 72V specs, Kabaza Management, and Vroom
                  city rides in Lilongwe.
                </p>
              </div>

              <div className="lg:col-span-8">
                <ContactFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Full-Bleed Editorial CTA Banner (Bright Blue Backdrop + Light Blue Text) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-primary px-5 py-20 md:px-8">
        <PhotoPlaceholder
          src="/images/taili-phoenix.jpg"
          sizes="100vw"
          label="Luvion Electric Motorcycle Lilongwe"
          aspectClass="absolute inset-0 h-full w-full"
          variant="hero"
          className="rounded-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#4B5AB2]/95 via-[#4B5AB2]/82 to-[#151312]/55"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
              {LUVION_CONTACT.slogan}
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Ready to own, manage, or ride electric in Lilongwe?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <RollButton href="/contact" label="Get in Touch" variant="light" />
            <RollButton
              href={buildWhatsAppUrl(
                "Hello Luvion Group, I would like to visit your Area 33 showroom or learn more."
              )}
              label="Chat on WhatsApp"
              variant="glass"
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
}
