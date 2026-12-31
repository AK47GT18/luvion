import type { Metadata } from "next";
import Link from "next/link";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { RollButton } from "@/components/RollButton";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
  buildWhatsAppUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Luvion Group services in Lilongwe: 100% Electric Motorcycle ownership (MK4,500,000), Kabaza Management, and Book a Ride (MK1,000/km) with Vroom.",
};

const INCLUDED_HIGHLIGHTS = [
  {
    icon: "bolt",
    text: "100% electric powertrain — zero fuel queues in Lilongwe",
  },
  {
    icon: "speed",
    text: `${MOTORCYCLE_SPECS.topSpeed} ${MOTORCYCLE_SPECS.topSpeedUnit} top speed and up to ${MOTORCYCLE_SPECS.range} ${MOTORCYCLE_SPECS.rangeUnit} per charge`,
  },
  {
    icon: "battery",
    text: `${MOTORCYCLE_SPECS.chargeTime} overnight charge from a standard home socket`,
  },
  {
    icon: "shield",
    text: "Protective helmet, raincoat, and wall charger included with every bike",
  },
  {
    icon: "handshake",
    text: "Hands-off Kabaza Management with agreed monthly returns",
  },
  {
    icon: "route",
    text: `Clean city rides at ${RIDE_PRICING.rateDisplay} in partnership with ${RIDE_PRICING.partnerName}`,
  },
] as const;

function ProgramIcon({ name }: { name: (typeof INCLUDED_HIGHLIGHTS)[number]["icon"] }) {
  switch (name) {
    case "bolt":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case "speed":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M12 14l4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case "battery":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="2" y="7" width="18" height="10" rx="2" />
          <path d="M22 11v2" />
          <path d="M6 11v2M10 11v2M14 11v2" />
        </svg>
      );
    case "shield":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "handshake":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </svg>
      );
    case "route":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <circle cx="6" cy="19" r="3" />
          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
          <circle cx="18" cy="5" r="3" />
        </svg>
      );
  }
}

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* 1. Full-Section Edge-to-Edge Sub-Hero (Bright Blue Backdrop + Light Blue Text) */}
      <section className="relative flex min-h-[54svh] w-full items-end overflow-hidden bg-primary pt-28 pb-14 sm:pb-20">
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

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 md:px-8">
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
              <RollButton
                href="/book-a-ride"
                label="Book a Ride"
                variant="glass"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What We Offer + 3 Service Pillars */}
      <section className="mx-auto max-w-[1320px] px-5 pt-16 pb-20 md:px-10">
        <Reveal>
          <div className="mb-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {LUVION_CONTACT.slogan}
              </p>
              <h2 className="type-h2 mt-2 text-ink">
                What We <span className="italic text-primary">Offer.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-8">
              <p className="text-base leading-relaxed text-ink sm:text-lg">
                We bring 100% electric motorcycles to Lilongwe with three clear ways to
                move: buy a bike for personal commuting, place one into Kabaza Management
                for agreed monthly returns, or book clean city rides with Vroom.
              </p>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                Every service is supported directly by our team at{" "}
                {LUVION_CONTACT.address}, with fast WhatsApp onboarding on{" "}
                {LUVION_CONTACT.phoneDisplay}.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {/* Pillar 1: Electric Motorcycle */}
          <Reveal delay={40}>
            <article className="editorial-card group flex h-full flex-col justify-between gap-6 rounded-[10px] border border-border-subtle bg-soft/60 p-6 hover:border-ink/30">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px] bg-ice">
                  <PhotoPlaceholder
                    src="/images/taili-cutout.png"
                    fit="contain"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    label="Taili Electric Motorcycle"
                    aspectClass="aspect-[4/3]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                    01
                  </span>
                  <span className="font-mono text-lg font-semibold text-ink tabular-nums">
                    {MOTORCYCLE_SPECS.priceDisplay}
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-medium text-ink">
                  Electric Motorcycle
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  100% electric motorcycle built for Lilongwe — 80 km/h top speed, up to
                  120 km per charge, 6–7 hour overnight charge, plus helmet, raincoat, and
                  charger included.
                </p>
              </div>
              <Link
                href="/motorcycle"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>View Bike Specs</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </Reveal>

          {/* Pillar 2: Kabaza Management (Bright Blue Featured Card + Light Blue Text) */}
          <Reveal delay={100}>
            <article className="editorial-card group flex h-full flex-col justify-between gap-6 rounded-[10px] bg-primary p-6 text-white">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px] bg-white">
                  <PhotoPlaceholder
                    src="/images/taili-rhino.jpg"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    label="Kabaza Management Electric Motorcycle"
                    aspectClass="aspect-[4/3]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-lilac tabular-nums">
                    02
                  </span>
                  <span className="font-mono text-base font-semibold text-sky-text">
                    Monthly Returns
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-medium text-white">
                  Kabaza Management
                </h3>
                <p className="text-sm leading-relaxed text-sky-text">
                  Buy a bike and sign a management agreement. Luvion handles the rider,
                  daily operations, and collections while paying you agreed monthly
                  returns.
                </p>
              </div>
              <Link
                href="/kabaza-management"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-white hover:text-lilac"
              >
                <span>See Kabaza Steps</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </Reveal>

          {/* Pillar 3: Book a Ride */}
          <Reveal delay={160}>
            <article className="editorial-card group flex h-full flex-col justify-between gap-6 rounded-[10px] border border-border-subtle bg-soft/60 p-6 hover:border-ink/30">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px] bg-white">
                  <PhotoPlaceholder
                    src="/images/taili-saibei.jpg"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    label="Luvion x Vroom Electric Ride"
                    aspectClass="aspect-[4/3]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                    03
                  </span>
                  <span className="font-mono text-lg font-semibold text-ink tabular-nums">
                    MK1,000/km
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-medium text-ink">
                  Book a Ride
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Quiet, clean electric rides across Lilongwe in mobility partnership with{" "}
                  {RIDE_PRICING.partnerName}. Estimate your fare by distance and book
                  directly on WhatsApp.
                </p>
              </div>
              <Link
                href="/book-a-ride"
                className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent hover:underline"
              >
                <span>Estimate &amp; Book Ride</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 3. Everything Included 2x3 Feature Grid */}
      <section className="bg-[#EEF7FF] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-xl text-center">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Everything Included Across Luvion
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                Clear pricing, complete riding gear, and direct Area 33 support.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            {INCLUDED_HIGHLIGHTS.map((item, index) => (
              <Reveal key={item.text} delay={index * 40}>
                <div className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF7FF] text-accent">
                    <ProgramIcon name={item.icon} />
                  </span>
                  <p className="text-sm font-medium text-ink sm:text-[15px]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Staggered 5-Image Mosaic + Luvion Pillars */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mx-auto mb-12 grid max-w-4xl grid-cols-3 items-center gap-3 sm:grid-cols-5">
            <div className="aspect-[3/4] translate-y-4 overflow-hidden rounded-xl bg-soft">
              <PhotoPlaceholder
                src="/images/taili-silver.jpg"
                sizes="180px"
                label="Taili Silver"
                aspectClass="h-full w-full"
                variant="motorcycle"
                className="rounded-none"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-ice">
              <PhotoPlaceholder
                src="/images/taili-cutout.png"
                fit="contain"
                sizes="180px"
                label="Taili Studio"
                aspectClass="h-full w-full"
                variant="motorcycle"
                className="rounded-none"
              />
            </div>
            <div className="aspect-[3/5] -translate-y-2 overflow-hidden rounded-xl bg-soft">
              <PhotoPlaceholder
                src="/images/taili-hero-hd.jpg"
                sizes="200px"
                label="Taili Lilongwe"
                aspectClass="h-full w-full"
                variant="motorcycle"
                className="rounded-none"
              />
            </div>
            <div className="hidden aspect-[3/4] overflow-hidden rounded-xl bg-soft sm:block">
              <PhotoPlaceholder
                src="/images/taili-rhino.jpg"
                sizes="180px"
                label="Taili Kabaza"
                aspectClass="h-full w-full"
                variant="motorcycle"
                className="rounded-none"
              />
            </div>
            <div className="hidden aspect-[3/4] translate-y-4 overflow-hidden rounded-xl bg-soft sm:block">
              <PhotoPlaceholder
                src="/images/taili-saibei.jpg"
                sizes="180px"
                label="Taili City Ride"
                aspectClass="h-full w-full"
                variant="motorcycle"
                className="rounded-none"
              />
            </div>
          </div>

          <Reveal>
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="mb-4 inline-block rounded-full border border-ink/15 px-4 py-1 text-xs font-medium text-ink-muted">
                Built for Lilongwe
              </span>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Designed for commuters,{" "}
                <span className="text-ink-muted">
                  Kabaza owners, and city riders
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-ink/10 bg-[#F5FAFF] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Showroom
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
                Area 33 Hub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Visit us near Kamuzu Central Hospital Roundabout (opposite KUHeS side) to
                inspect the bike or review management terms in person.
              </p>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-[#F5FAFF] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Direct Line
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
                WhatsApp First
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every enquiry and ride booking opens WhatsApp on{" "}
                {LUVION_CONTACT.phoneDisplay} with your exact details pre-filled.
              </p>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-[#F5FAFF] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Mobility Partner
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
                Lilongwe &times; {RIDE_PRICING.partnerName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Clean electric rides across Lilongwe at {RIDE_PRICING.rateDisplay},
                delivered in mobility partnership with {RIDE_PRICING.partnerName}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Editorial CTA Banner (Flush to White Footer) */}
      <section className="relative flex min-h-[360px] w-full items-center overflow-hidden bg-ink px-5 py-20 sm:px-8">
        <PhotoPlaceholder
          src="/images/taili-phoenix.jpg"
          sizes="100vw"
          label="Luvion Group Electric Motorcycle"
          aspectClass="absolute inset-0 h-full w-full"
          variant="hero"
          className="rounded-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B2B]/90 via-[#0B1B2B]/75 to-[#0B1B2B]/45"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {LUVION_CONTACT.slogan}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Start your electric ride or Kabaza partnership today.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-primary py-2.5 pl-6 pr-2.5 text-sm font-bold text-ink transition-colors hover:bg-primary-hover"
            >
              <span>Contact Our Team</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-transform duration-150 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Luvion Group, I would like to learn more about your services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
