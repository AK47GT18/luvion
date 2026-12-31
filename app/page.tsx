import Link from "next/link";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { RollButton } from "@/components/RollButton";
import { CountUp } from "@/components/CountUp";
import { HomeShowcaseTabs } from "@/components/HomeShowcaseTabs";
import { HomeHighlightsWheel } from "@/components/HomeHighlightsWheel";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
} from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="bg-white text-ink">
      {/* 1. Full-Bleed 100svh Edge-to-Edge Hero (No White Shade) */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-ink pt-24">
        <div className="absolute inset-0 z-0">
          <PhotoPlaceholder
            src="/images/taili-hero-hd.jpg"
            priority
            sizes="100vw"
            label="Luvion Taili Electric Motorcycle in Lilongwe"
            aspectClass="h-full w-full"
            variant="hero"
            heroZoom
            className="rounded-none"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#0B1B2B]/75 via-[#0B1B2B]/15 to-[#0B1B2B]/35"
        />

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1280px] px-4 py-12 md:px-8">
          <div className="flex max-w-xl flex-col items-start gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Luvion Group &bull; Lilongwe
            </p>
            <h1 className="font-heading text-[38px] leading-[1.08] tracking-[-0.03em] text-white sm:text-[52px] lg:text-[62px]">
              <span className="block">
                <span className="font-normal text-white/90">
                  <WordReveal text="Move" baseDelay={40} stepDelay={65} />{" "}
                </span>
                <span className="font-semibold text-white">
                  <WordReveal text="Up Now." baseDelay={110} stepDelay={65} />
                </span>
              </span>
              <span className="mt-1 block">
                <span className="font-normal text-white/90">
                  <WordReveal text="Ride" baseDelay={200} stepDelay={65} />{" "}
                </span>
                <span className="font-semibold text-white">
                  <WordReveal text="Electric." baseDelay={260} stepDelay={65} />
                </span>
              </span>
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-white/90 sm:text-[15px]">
              100% electric motorcycles in Lilongwe — own a bike for{" "}
              {MOTORCYCLE_SPECS.priceDisplay}, join Kabaza Management, or ride
              with {RIDE_PRICING.partnerName}.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <RollButton
                href="/motorcycle"
                label="Own a bike"
                variant="primary"
              />
              <RollButton
                href="/book-a-ride"
                label="Book a ride"
                variant="glass"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-6 px-4 pb-8 md:flex-row md:items-end md:px-8">
          <p className="max-w-sm text-xs leading-relaxed text-white/90 sm:text-sm">
            Electric motorcycles built for Lilongwe commutes, Kabaza
            operations, and clean city rides.
          </p>

          <div className="flex flex-wrap items-end gap-8 md:gap-12">
            <div>
              <p className="whitespace-nowrap font-heading text-2xl font-normal text-white tabular-nums md:text-[38px] md:leading-none">
                <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
              </p>
              <p className="mt-1.5 text-xs text-white/80">Top Speed</p>
            </div>
            <div>
              <p className="whitespace-nowrap font-heading text-2xl font-normal text-white tabular-nums md:text-[38px] md:leading-none">
                <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
              </p>
              <p className="mt-1.5 text-xs text-white/80">Range Per Charge</p>
            </div>
            <div>
              <p className="whitespace-nowrap font-heading text-2xl font-normal text-white tabular-nums md:text-[38px] md:leading-none">
                6–7 hrs
              </p>
              <p className="mt-1.5 text-xs text-white/80">
                Overnight Home Charge
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Luvion — Editorial Intro + 3-Card Bento + 4 Centered Stats (1-to-1 with Reference) */}
      <section id="about" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <Reveal>
            {/* Top Editorial Row */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-block rounded-full border border-ink/10 bg-[#F7F8FA] px-3.5 py-1 text-xs font-medium text-ink-muted">
                  About Luvion
                </span>
              </div>

              <div className="lg:col-span-8">
                <h2 className="type-statement text-ink">
                  Bringing clean, zero-fuel electric motorcycles to Lilongwe — for
                  daily commuters, Kabaza owners, and{" "}
                  <span className="text-ink-muted">
                    quiet city rides with {RIDE_PRICING.partnerName}.
                  </span>
                </h2>
              </div>
            </div>

            {/* 3-Column Feature Trio */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {/* Card 1: Overview + 3 Inline Spec Icons + Pill CTA */}
              <article className="editorial-card flex flex-col justify-between gap-6 rounded-3xl border border-border-subtle bg-soft p-7 hover:border-ink/30">
                <div className="space-y-5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    >
                      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </span>

                  <p className="text-sm leading-relaxed text-ink-muted">
                    Own a 100% electric motorcycle for{" "}
                    <strong className="font-semibold text-ink">
                      {MOTORCYCLE_SPECS.priceDisplay}
                    </strong>
                    , place it into Kabaza Management for agreed monthly returns,
                    or book rides at {RIDE_PRICING.rateDisplay}.
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-t border-ink/10 pt-4 text-[11px] font-medium text-ink">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>100% Electric</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>6–7 hr Charge</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>Gear Included</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <RollButton
                    href="/about"
                    label="Explore Story"
                    variant="primary"
                  />
                </div>
              </article>

              {/* Card 2: Full-Bleed Center Photo Card */}
              <Link
                href="/motorcycle"
                className="editorial-card group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-7"
              >
                <PhotoPlaceholder
                  src="/images/taili-silver.jpg"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  label="Taili 100% electric motorcycle"
                  aspectClass="absolute inset-0 h-full w-full"
                  variant="motorcycle"
                  zoomOnHover
                  className="rounded-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0B1B2B]/55 via-transparent to-[#0B1B2B]/80"
                />

                <h3 className="relative z-10 font-heading text-xl font-medium text-white">
                  Taili Electric
                </h3>

                <p className="relative z-10 max-w-[240px] text-xs leading-relaxed text-white/90 sm:text-sm">
                  {MOTORCYCLE_SPECS.topSpeed} {MOTORCYCLE_SPECS.topSpeedUnit} top
                  speed &amp; up to {MOTORCYCLE_SPECS.range}{" "}
                  {MOTORCYCLE_SPECS.rangeUnit} per charge.
                </p>
              </Link>

              {/* Card 3: Fanned 3-Photo Stack + Area 33 Info */}
              <Link
                href="/kabaza-management"
                className="editorial-card group flex flex-col justify-between gap-6 rounded-3xl border border-border-subtle bg-soft p-7 hover:border-ink/30"
              >
                <div className="relative mx-auto flex h-40 w-full max-w-[250px] items-center justify-center pt-2">
                  <div className="h-28 w-20 -rotate-12 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-[15deg]">
                    <PhotoPlaceholder
                      src="/images/taili-rhino.jpg"
                      sizes="100px"
                      label="Taili Kabaza"
                      aspectClass="h-full w-full"
                      variant="kabaza"
                      className="rounded-none"
                    />
                  </div>
                  <div className="z-10 -mx-3 h-32 w-24 overflow-hidden rounded-xl border-2 border-white bg-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                    <PhotoPlaceholder
                      src="/images/taili-saibei.jpg"
                      sizes="120px"
                      label="Taili Lilongwe"
                      aspectClass="h-full w-full"
                      variant="motorcycle"
                      className="rounded-none"
                    />
                  </div>
                  <div className="h-28 w-20 rotate-12 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-[15deg]">
                    <PhotoPlaceholder
                      src="/images/taili-orca.jpg"
                      sizes="100px"
                      label="Taili Utility"
                      aspectClass="h-full w-full"
                      variant="motorcycle"
                      className="rounded-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Visit us at {LUVION_CONTACT.address} or reach our team on{" "}
                    <span className="font-semibold text-ink">
                      {LUVION_CONTACT.phoneDisplay}
                    </span>
                    .
                  </p>
                  <p className="text-xs font-semibold text-accent">
                    Kabaza Management &amp; Area 33 Hub &rarr;
                  </p>
                </div>
              </Link>
            </div>

            {/* 4-Column Hairline Key Specs Strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 rounded-3xl border border-border-subtle bg-soft px-6 py-8 md:grid-cols-4 md:px-10 md:py-10">
              <div className="flex flex-col gap-1 border-border-subtle md:border-r md:pr-6">
                <p className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  MK4.5M
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Complete bike package
                </p>
              </div>
              <div className="flex flex-col gap-1 border-border-subtle md:border-r md:pr-6">
                <p className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Top electric speed
                </p>
              </div>
              <div className="flex flex-col gap-1 border-border-subtle md:border-r md:pr-6">
                <p className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Up to per charge
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-mono text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  6–7 hrs
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Overnight home charge
                </p>
              </div>
            </div>

            {/* Bottom Half of Reference: Why Lilongwe chooses Luvion */}
            <div className="mt-24">
              <span className="inline-block rounded-full border border-border-subtle bg-soft px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                Why Choose Us
              </span>

              <div className="mt-4 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="type-h2 text-ink">
                    Why Lilongwe{" "}
                    <span className="text-ink-muted">chooses Luvion.</span>
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="max-w-sm text-sm leading-relaxed text-ink-muted lg:ml-auto lg:text-right">
                    Every motorcycle and ride is backed by Area 33 support,
                    included safety gear, and clear pricing.
                  </p>
                </div>
              </div>

              {/* 3-Column Asymmetric Bento */}
              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                {/* Left Tall Card: Area 33 Showroom */}
                <article className="editorial-card flex min-h-[340px] flex-col justify-between rounded-3xl border border-border-subtle bg-soft p-7 hover:border-ink/30">
                  <div
                    aria-hidden="true"
                    className="h-32 w-full rounded-2xl bg-grid-light opacity-80"
                  />
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      Area 33 Local Hub
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      Visit us in {LUVION_CONTACT.address} to inspect the bikes
                      in person or speak directly with our Lilongwe team.
                    </p>
                  </div>
                </article>

                {/* Middle Stacked 2 Cards */}
                <div className="flex flex-col gap-5">
                  <article className="editorial-card flex flex-1 flex-col justify-between rounded-3xl border border-border-subtle bg-soft p-6 hover:border-ink/30">
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      72V Electric Power
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      Brushless hub motor with 80 km/h top speed, up to 120 km
                      range, and 6–7 hour overnight charging.
                    </p>
                  </article>

                  <article className="editorial-card flex flex-1 flex-col justify-between rounded-3xl border border-border-subtle bg-soft p-6 hover:border-ink/30">
                    <div className="space-y-3">
                      <h3 className="font-heading text-lg font-semibold text-ink">
                        Kabaza &amp; {RIDE_PRICING.partnerName}
                      </h3>
                      <div className="flex -space-x-2">
                        {[
                          "/images/taili-silver.jpg",
                          "/images/taili-rhino.jpg",
                          "/images/taili-saibei.jpg",
                          "/images/taili-orca.jpg",
                        ].map((thumb) => (
                          <div
                            key={thumb}
                            className="h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-white"
                          >
                            <PhotoPlaceholder
                              src={thumb}
                              sizes="32px"
                              label="Taili"
                              aspectClass="h-full w-full"
                              variant="motorcycle"
                              className="rounded-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      Managed Kabaza operations with monthly owner returns, plus{" "}
                      {RIDE_PRICING.rateDisplay} city rides with{" "}
                      {RIDE_PRICING.partnerName}.
                    </p>
                  </article>
                </div>

                {/* Right Tall Photo Card */}
                <Link
                  href="/services"
                  className="editorial-card group relative flex min-h-[340px] items-end justify-between overflow-hidden rounded-3xl bg-ink p-7"
                >
                  <PhotoPlaceholder
                    src="/images/taili-hero.jpg"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    label="Explore Luvion Services"
                    aspectClass="absolute inset-0 h-full w-full"
                    variant="hero"
                    zoomOnHover
                    className="rounded-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/85 via-[#0B1B2B]/20 to-transparent"
                  />
                  <p className="relative z-10 max-w-[180px] text-sm font-medium leading-snug text-white">
                    See all services and specs.
                  </p>
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors duration-200 group-hover:bg-primary">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="arrow-turn"
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Signature Electric Bike & Interactive Estimator */}
      <section className="border-t border-ink/10 bg-white py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <Reveal>
            <div className="mb-10 flex items-center gap-4">
              <span className="font-mono text-[13px] font-medium text-accent tabular-nums">
                02
              </span>
              <div className="h-px flex-1 bg-[#BDC8D1]" />
              <span className="text-xs font-medium uppercase tracking-wider text-[#3E484F]">
                Specifications &amp; Fare Estimator
              </span>
            </div>

            <HomeShowcaseTabs />
          </Reveal>
        </div>
      </section>

      {/* 4. Animated Curved Wheel */}
      <section className="overflow-hidden border-t border-ink/10 bg-white py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <Reveal>
            <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-2 text-center">
              <h2 className="font-heading text-[28px] font-semibold leading-[34px] tracking-[-0.4px] text-ink lg:text-[48px] lg:leading-[54px] lg:tracking-[-1px]">
                Five reasons <span className="text-accent">Lilongwe</span> moves
                with <span className="italic">Luvion</span>
              </h2>
              <p className="text-sm text-[#3E484F]">
                Transparent pricing, practical specs, and local support in Area
                33.
              </p>
            </div>

            <HomeHighlightsWheel />
          </Reveal>
        </div>
      </section>

      {/* 5. Full-Bleed Editorial CTA Banner Connected Directly to White Footer */}
      <section className="relative flex min-h-[360px] w-full items-center overflow-hidden bg-ink px-4 py-20 md:px-8">
        <PhotoPlaceholder
          src="/images/taili-phoenix.jpg"
          sizes="100vw"
          label="Luvion electric motorcycle showcase"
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
              {LUVION_CONTACT.slogan} &bull; {LUVION_CONTACT.city}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to ride clean or own a bike in Lilongwe?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              Visit us at {LUVION_CONTACT.address} or reach our team directly on
              WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <RollButton href="/contact" label="Get in Touch" variant="primary" />
            <RollButton
              href={LUVION_CONTACT.whatsappBase}
              label={`WhatsApp ${LUVION_CONTACT.phoneDisplay}`}
              variant="glass"
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
}
