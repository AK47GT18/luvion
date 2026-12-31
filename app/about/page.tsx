import type { Metadata } from "next";
import Link from "next/link";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { ClipReveal, Reveal, WordReveal } from "@/components/Reveal";
import { MissionStatementSwitcher } from "@/components/MissionStatementSwitcher";
import { BlueCircleAction, EditorialLink, RollButton } from "@/components/RollButton";
import { CountUp } from "@/components/CountUp";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
  buildWhatsAppUrl,
} from "@/lib/constants";

import { ContactFaq } from "@/components/ContactFaq";
export const metadata: Metadata = {
  title: "About Luvion | Electric Mobility in Malawi",
  description:
    "Learn about Luvion's approach to electric mobility, motorcycle ownership, Kabaza management, and transport solutions in Lilongwe, Malawi.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    tag: "Personal Mobility",
    title: "100% Electric Ownership",
    body: `Own a complete Taili electric motorcycle for ${MOTORCYCLE_SPECS.priceDisplay} — including protective helmet, weatherproof raincoat, and wall charger with zero fuel queues.`,
  },
  {
    tag: "Commercial Fleet",
    title: "Kabaza Management",
    body: "Place your motorcycle into our managed Lilongwe fleet. We handle rider placement, daily operations, and scheduled maintenance under a signed management agreement.",
  },
  {
    tag: "On-Demand Rides",
    title: `City Rides × ${RIDE_PRICING.partnerName}`,
    body: `Book quiet, zero-emission city trips across Lilongwe at ${RIDE_PRICING.rateDisplay} in mobility partnership with ${RIDE_PRICING.partnerName}.`,
  },
];

const SPEC_TIMELINE = [
  {
    tag: "Powertrain",
    text: "72V high-efficiency electric architecture with a direct-drive brushless hub motor delivering smooth, quiet torque for daily Lilongwe commutes.",
  },
  {
    tag: "Speed & Control",
    text: "Up to 80 km/h top speed paired with front and rear hydraulic disc brakes, hydraulic front forks, and reinforced rear shocks.",
  },
  {
    tag: "Range & Charge",
    text: "Up to 120 km range per charge with a 6–7 hour overnight charge from a standard household wall socket.",
  },
  {
    tag: "Safety & Tech",
    text: "High-intensity LED headlight & DRLs, digital LCD/LED speed and battery display, anti-theft alarm, and keyless lock.",
  },
  {
    tag: "Included Kit",
    text: "Complete package at MK4,500,000 — including protective helmet, weatherproof raincoat, and home wall charger.",
  },
  {
    tag: "Lilongwe Hub",
    text: `Showroom and support at ${LUVION_CONTACT.address}, ${LUVION_CONTACT.city} — plus ${RIDE_PRICING.rateDisplay} city rides with ${RIDE_PRICING.partnerName}.`,
  },
];

const ESSENTIALS_ROW = [
  {
    src: "/images/taili-cutout.png",
    fit: "contain" as const,
    bgClass: "bg-soft/60",
    title: "Electric Motorcycle",
    subtitle: `${MOTORCYCLE_SPECS.priceDisplay} · 100% Electric`,
    href: "/motorcycle",
  },
  {
    src: "/images/taili-silver.jpg",
    fit: "cover" as const,
    bgClass: "bg-soft/60",
    title: "Included Riding Gear",
    subtitle: "Helmet, Raincoat & Charger",
    href: "/motorcycle",
  },
  {
    src: "/images/taili-rhino.jpg",
    fit: "cover" as const,
    bgClass: "bg-soft/60",
    title: "Kabaza Management",
    subtitle: "Rider, Ops & Management Agreement",
    href: "/kabaza-management",
  },
  {
    src: "/images/taili-saibei.jpg",
    fit: "cover" as const,
    bgClass: "bg-soft/60",
    title: `Book a Ride × ${RIDE_PRICING.partnerName}`,
    subtitle: `${RIDE_PRICING.rateDisplay} in Lilongwe`,
    href: "/book-a-ride",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      {/* 1. Full-Bleed Editorial Sub-Hero */}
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
                  text="A better way forward"
                  baseDelay={30}
                  stepDelay={55}
                />{" "}
                <span className="text-sky-text">
                  <WordReveal
                    text="begins here."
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
              <BlueCircleAction
                href="/services"
                label="Explore Services"
                tone="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pure White Borderless Stats Strip (Immediate CountUp & Entrance) */}
      <section className="w-full bg-white text-ink">
        <Reveal variant="rise">
          <div className="grid w-full grid-cols-2 gap-10 px-5 py-16 md:grid-cols-4 md:px-12 md:py-20">
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={72} suffix="V" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Brushless Hub Motor
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Top Electric Speed*
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Range Per Charge*
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={6} suffix="–7 hrs" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Overnight Home Charge*
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Why Electric Mobility & The Problem We Address (Slide Left + Right) */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-12 md:px-10 md:py-20">
        <Reveal variant="left">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Why Electric Mobility
              </p>
              <h2 className="type-h2 text-ink">
                Built around{" "}
                <span className="text-primary">Lilongwe&apos;s daily commute.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-7">
              <div className="space-y-3 border-t border-border-subtle pt-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-soft text-ink"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
                      <path d="M3 10h11" />
                      <path d="M14 10h2a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5" />
                      <path d="M2 22h13" />
                    </svg>
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    The problem we address
                  </h3>
                </div>
                <p className="text-sm leading-[1.7] text-ink-muted sm:text-[15px]">
                  Daily riders and Kabaza operators across Lilongwe face
                  unpredictable fuel availability, long station queues, and
                  ongoing engine maintenance. Fuel-dependent commuting slows
                  both personal mobility and small business operations.
                </p>
              </div>
              <div className="space-y-3 border-t border-border-subtle pt-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-soft text-ink"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22v-5" />
                      <path d="M9 8V2" />
                      <path d="M15 8V2" />
                      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
                    </svg>
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    Our practical approach
                  </h3>
                </div>
                <p className="text-sm leading-[1.7] text-ink-muted sm:text-[15px]">
                  Every Luvion motorcycle runs on a 72V direct-drive brushless
                  hub motor that charges overnight in 6–7 hours from a standard
                  household socket—giving commuters and fleet owners predictable
                  daily transport from our Area 33 showroom.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Animated Two-Text Mission & Vision Statement (Bright Blue Band) */}
      <section className="w-full bg-primary text-white">
        <Reveal variant="scale">
          <MissionStatementSwitcher />
        </Reveal>
      </section>

      {/* 5. Unboxed Three Pillars (Open Top-Rule Columns, No Box Borders) */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="mb-12 space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Personal &amp; Commercial Mobility
            </p>
            <h2 className="type-h2 text-ink">
              Three pillars{" "}
              <span className="text-ink-muted">of our mobility hub.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.tag} delay={idx * 80}>
              <div className="flex h-full flex-col justify-between gap-6 border-t-2 border-primary pt-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {pillar.tag}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-ink-muted">
                    {pillar.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Engineering & Specs Spread */}
      <section className="mx-auto w-full max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <Reveal variant="right">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
                Published Specifications
              </p>
              <h2 className="type-h2 mt-3 text-ink">
                Built for daily{" "}
                <span className="text-ink-muted">Lilongwe roads.</span>
              </h2>

              <div className="mt-8 grid grid-cols-12 items-end gap-4">
                <div className="col-span-7">
                  <ClipReveal className="aspect-[3/4] rounded-[8px] bg-ice">
                    <PhotoPlaceholder
                      src="/images/taili-silver.jpg"
                      sizes="(max-width: 1024px) 60vw, 24vw"
                      label="Taili Electric Motorcycle in Silver"
                      aspectClass="h-full w-full"
                      variant="motorcycle"
                      className="rounded-none"
                    />
                  </ClipReveal>
                </div>
                <div className="col-span-5">
                  <ClipReveal className="aspect-[3/4] rounded-[8px] bg-ice">
                    <PhotoPlaceholder
                      src="/images/taili-orca.jpg"
                      sizes="(max-width: 1024px) 40vw, 18vw"
                      label="Taili Utility Floorboard"
                      aspectClass="h-full w-full"
                      variant="motorcycle"
                      className="rounded-none"
                    />
                  </ClipReveal>
                </div>
              </div>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
              {SPEC_TIMELINE.map((row) => (
                <div
                  key={row.tag}
                  className="grid grid-cols-12 items-baseline gap-4 py-6"
                >
                  <span className="col-span-4 font-mono text-xs font-semibold uppercase tracking-wider text-primary sm:col-span-3">
                    {row.tag}
                  </span>
                  <p className="col-span-8 text-sm leading-relaxed text-ink-muted sm:col-span-9 sm:text-[15px]">
                    {row.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Unboxed Four Clear Essentials Showcase */}
      <section className="bg-soft/40 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-10">
          <Reveal variant="scale">
            <div className="mb-12 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="type-h2 text-ink">
                  Built around four{" "}
                  <span className="text-ink-muted">clear essentials.</span>
                </h2>
              </div>
              <div className="md:col-span-5">
                <p className="max-w-md text-sm leading-relaxed text-ink-muted md:ml-auto md:text-right">
                  From personal ownership and included safety gear to Kabaza
                  Management and city rides with {RIDE_PRICING.partnerName}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {ESSENTIALS_ROW.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col gap-4"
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
                  <div className="flex items-start justify-between gap-3 border-t border-border-subtle pt-3">
                    <div>
                      <h3 className="font-sans text-base font-semibold text-ink transition-colors group-hover:text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {item.subtitle}
                      </p>
                    </div>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="arrow-turn mt-1 h-4 w-4 shrink-0 text-ink transition-colors group-hover:text-primary"
                    >
                      <path d="M4.5 11.5L11.5 4.5" />
                      <path d="M5.5 4.5H11.5V10.5" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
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

      {/* 9. Full-Bleed Editorial CTA Banner */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-primary px-5 py-20 md:px-10">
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

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
              {LUVION_CONTACT.slogan}
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Ready to own, manage, or ride electric in Lilongwe?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <RollButton href="/contact" label="Get in Touch" variant="primary" />
            <EditorialLink
              href={buildWhatsAppUrl(
                "Hello Luvion Group, I would like to visit your Area 33 showroom or learn more."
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
