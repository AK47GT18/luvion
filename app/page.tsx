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

const MOBILITY_SERVICES = [
  {
    index: "01",
    title: "Own a bike",
    subtitle: `${MOTORCYCLE_SPECS.priceDisplay} · Personal electric mobility`,
    description:
      "Complete 100% electric motorcycle package with helmet, weatherproof raincoat, and home charger included.",
    src: "/images/taili-silver.jpg",
    href: "/motorcycle",
    cta: "Explore Taili",
  },
  {
    index: "02",
    title: "Kabaza Management",
    subtitle: "Managed fleet · Monthly returns",
    description:
      "Buy a bike and partner with Luvion. We handle rider placement, daily operations, and scheduled maintenance.",
    src: "/images/taili-rhino.jpg",
    href: "/kabaza-management",
    cta: "View Kabaza Program",
  },
  {
    index: "03",
    title: RIDE_PRICING.partnerName,
    subtitle: `${RIDE_PRICING.rateDisplay} · City rides`,
    description:
      "Convenient, quiet zero-emission rides across Lilongwe in mobility partnership with Vroom.",
    src: "/images/taili-saibei.jpg",
    href: "/book-a-ride",
    cta: "Book a ride",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white text-ink">
      {/* 1. Full-Bleed Editorial Hero + Performance Strip */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-primary pt-28">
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
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#4B5AB2]/92 via-[#4B5AB2]/50 to-[#151312]/55"
        />

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1320px] px-5 py-14 md:px-10">
          <div className="flex max-w-2xl flex-col items-start gap-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-lilac">
              The Future of Mobility &bull; Lilongwe
            </p>
            <h1 className="type-hero text-white">
              <span className="block">
                <WordReveal text="Move Up Now." baseDelay={40} stepDelay={65} />
              </span>
              <span className="mt-1 block italic text-sky-text">
                <WordReveal text="Ride Electric." baseDelay={180} stepDelay={65} />
              </span>
            </h1>

            <p className="max-w-md text-base leading-relaxed text-sky-text sm:text-[17px]">
              A smarter way to move through the city — own a bike for{" "}
              {MOTORCYCLE_SPECS.priceDisplay}, partner through Kabaza
              Management, or ride with {RIDE_PRICING.partnerName}.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <RollButton
                href="/motorcycle"
                label="Explore Taili"
                variant="light"
              />
              <RollButton
                href="/book-a-ride"
                label="Discover Vroom"
                variant="glass"
              />
            </div>
          </div>
        </div>

        {/* Bottom Performance Strip */}
        <div className="relative z-10 border-t border-white/15 bg-[#151312]/25 backdrop-blur-xs">
          <div className="mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-6 px-5 py-7 md:flex-row md:items-end md:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lilac">
              Built for everyday mobility
            </p>

            <div className="flex flex-wrap items-baseline gap-10 md:gap-14">
              <div>
                <p className="whitespace-nowrap font-sans text-2xl font-semibold text-white tabular-nums md:text-[34px] md:leading-none">
                  <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
                </p>
                <p className="mt-1.5 text-xs text-sky-text">Top Speed</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-sans text-2xl font-semibold text-white tabular-nums md:text-[34px] md:leading-none">
                  <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
                </p>
                <p className="mt-1.5 text-xs text-sky-text">Range Per Charge</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-sans text-2xl font-semibold text-white tabular-nums md:text-[34px] md:leading-none">
                  6–7 hrs
                </p>
                <p className="mt-1.5 text-xs text-sky-text">
                  Overnight Home Charge
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction — Asymmetric Image & Editorial Text */}
      <section id="about" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="group overflow-hidden rounded-[10px] bg-soft lg:col-span-7">
                <PhotoPlaceholder
                  src="/images/taili-silver.jpg"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  label="Taili 100% electric motorcycle in Lilongwe"
                  aspectClass="aspect-[16/10]"
                  variant="motorcycle"
                  zoomOnHover
                  className="rounded-none"
                />
              </div>

              <div className="flex flex-col items-start gap-6 lg:col-span-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Who We Are
                </p>
                <h2 className="type-h2 text-ink">
                  Moving Malawi{" "}
                  <span className="italic text-primary">forward.</span>
                </h2>
                <p className="text-base leading-[1.65] text-ink-muted">
                  Electric mobility built around everyday journeys, smarter
                  ownership, and a quieter, fuel-free way to get around{" "}
                  {LUVION_CONTACT.city}. Visit our showroom at{" "}
                  {LUVION_CONTACT.address} to experience the fleet in person.
                </p>
                <div className="pt-1">
                  <RollButton
                    href="/about"
                    label="Our story"
                    variant="outline"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Product Showcase — Taili Electric & Interactive Estimator */}
      <section className="border-t border-border-subtle bg-soft/60 py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <HomeShowcaseTabs />
          </Reveal>
        </div>
      </section>

      {/* 4. Mobility Services — Editorial Image & Text Columns */}
      <section className="border-t border-border-subtle bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Mobility Services
                </p>
                <h2 className="type-h2 mt-3 text-ink">
                  More than just{" "}
                  <span className="italic text-ink-muted">a motorcycle.</span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-md text-sm leading-relaxed text-ink-muted lg:ml-auto lg:text-right sm:text-base">
                  Three clear pathways into electric mobility — personal
                  ownership, managed Kabaza returns, and clean city rides.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {MOBILITY_SERVICES.map((service) => (
                <Link
                  key={service.index}
                  href={service.href}
                  className="editorial-card group flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-[10px] bg-soft">
                      <PhotoPlaceholder
                        src={service.src}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        label={service.title}
                        aspectClass="aspect-[4/3]"
                        variant="motorcycle"
                        zoomOnHover
                        className="rounded-none"
                      />
                    </div>
                    <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                        {service.index} &bull; {service.subtitle}
                      </span>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="arrow-turn h-4 w-4 text-ink transition-colors group-hover:text-primary"
                      >
                        <path d="M4.5 11.5L11.5 4.5" />
                        <path d="M5.5 4.5H11.5V10.5" />
                      </svg>
                    </div>
                    <h3 className="font-editorial text-3xl font-normal tracking-tight text-ink transition-colors group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {service.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Customer Stories & Highlights Wheel (Preserved) */}
      <section className="overflow-hidden border-t border-border-subtle bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-2 text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Customer Stories
              </p>
              <h2 className="type-h2 text-ink">
                Five reasons <span className="text-primary">Lilongwe</span> moves
                with <span className="italic">Luvion</span>
              </h2>
              <p className="text-sm text-ink-muted">
                Transparent pricing, practical specs, and local support in Area
                33.
              </p>
            </div>

            <HomeHighlightsWheel />
          </Reveal>
        </div>
      </section>

      {/* 6. Full-Bleed Editorial CTA Banner (Bright Blue Backdrop + Light Blue Text) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-primary px-5 py-20 md:px-10">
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
          className="absolute inset-0 bg-gradient-to-r from-[#4B5AB2]/95 via-[#4B5AB2]/82 to-[#151312]/55"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
              Come See Us &bull; {LUVION_CONTACT.city}
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Let&apos;s get you <span className="italic text-sky-text">moving.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-sky-text sm:text-base">
              Visit the Luvion showroom in {LUVION_CONTACT.address} or reach
              our team directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <RollButton href="/contact" label="Get in Touch" variant="light" />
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
