import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { ClipReveal, Reveal, WordReveal } from "@/components/Reveal";
import {
  BlueCircleAction,
  EditorialLink,
  RollButton,
} from "@/components/RollButton";
import { CountUp } from "@/components/CountUp";
import { TailiEditorialShowcase } from "@/components/TailiEditorialShowcase";
import { ServicesEditorialIndex } from "@/components/ServicesEditorialIndex";
import { HomeHighlightsWheel } from "@/components/HomeHighlightsWheel";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Electric Motorcycles & Mobility in Malawi | Luvion",
  description:
    "Discover Luvion, bringing 100% electric motorcycles, Kabaza management, and convenient Vroom rides to Lilongwe, Malawi.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="bg-white text-ink">
      <JsonLd data={localBusinessJsonLd()} />
      {/* 1. Full-Bleed Automotive Campaign Hero */}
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
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#151312]/80 via-[#4B5AB2]/45 to-[#151312]/45"
        />

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1320px] px-5 py-16 md:px-10">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-lilac">
              Electric Mobility &bull; {LUVION_CONTACT.city}
            </p>
            <h1 className="type-hero text-white">
              <span className="block">
                <WordReveal
                  text="Move Differently."
                  baseDelay={40}
                  stepDelay={65}
                />
              </span>
              <span className="mt-1 block text-sky-text">
                <WordReveal
                  text="Move Electric."
                  baseDelay={180}
                  stepDelay={65}
                />
              </span>
            </h1>

            <p className="max-w-md text-base leading-relaxed text-sky-text sm:text-[17px]">
              Meet the Taili. Electric mobility for everyday journeys in
              Lilongwe.
            </p>

            <div className="flex flex-wrap items-center gap-8 pt-2">
              <BlueCircleAction
                href="/motorcycle"
                label="Explore Taili"
                tone="light"
              />
              <EditorialLink
                href="/book-a-ride"
                label="Discover Vroom"
                tone="light"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 pb-7 md:px-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lilac/90">
            Built around movement &bull; Lilongwe
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-text/80">
            Scroll &darr;
          </span>
        </div>
      </section>

      {/* 2. Pure White Borderless Stats Strip (Full Section Width + Count Animations) */}
      <section className="w-full bg-white text-ink">
        <div className="grid w-full grid-cols-2 gap-8 px-5 py-14 sm:px-8 md:grid-cols-4 md:px-14 md:py-16">
          <div>
            <p className="font-sans text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-5xl">
              <CountUp end={72} suffix="V" />
            </p>
            <p className="mt-1.5 text-xs font-medium text-ink-muted sm:text-sm">
              Brushless Hub Motor
            </p>
          </div>
          <div>
            <p className="font-sans text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-5xl">
              <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
            </p>
            <p className="mt-1.5 text-xs font-medium text-ink-muted sm:text-sm">
              Top Electric Speed*
            </p>
          </div>
          <div>
            <p className="font-sans text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-5xl">
              <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
            </p>
            <p className="mt-1.5 text-xs font-medium text-ink-muted sm:text-sm">
              Range Per Charge*
            </p>
          </div>
          <div>
            <p className="font-sans text-4xl font-semibold tracking-tight text-ink tabular-nums sm:text-5xl">
              <CountUp end={6} suffix="–7 hrs" />
            </p>
            <p className="mt-1.5 text-xs font-medium text-ink-muted sm:text-sm">
              Overnight Home Charge*
            </p>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Editorial Spread + 2x2 Photo Mosaic (Matching Reference Bottom) */}
      <section id="about" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Year/Tag + Horizontal Service Labels + Bottom CTA */}
            <Reveal variant="left" className="flex flex-col justify-between gap-12 lg:col-span-5">
              <div className="space-y-8">
                <p className="font-mono text-sm font-medium text-ink">
                  2026 &bull; Area 33, Lilongwe
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                  <Link
                    href="/motorcycle"
                    className="font-semibold text-ink transition-colors hover:text-primary"
                  >
                    Electric Ownership
                  </Link>
                  <Link
                    href="/kabaza-management"
                    className="text-ink-muted transition-colors hover:text-primary"
                  >
                    Kabaza Management
                  </Link>
                  <Link
                    href="/book-a-ride"
                    className="text-ink-muted transition-colors hover:text-primary"
                  >
                    Vroom Rides
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="type-h3 text-ink">Move Up Now.</h2>
                <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
                  Visit our Area 33 showroom near Kamuzu Central Hospital
                  Roundabout (opposite KUHeS side) or connect with our team
                  directly.
                </p>
                <div className="pt-1">
                  <RollButton
                    href="/contact"
                    label="Contact Our Team"
                    variant="primary"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Column: Editorial Statement + 2x2 Photography Mosaic */}
            <div className="space-y-10 lg:col-span-7">
              <Reveal variant="right">
                <p className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-ink sm:text-2xl lg:text-[28px]">
                  Replacing noisy petrol trips and fuel queues in Lilongwe with
                  quiet 72V electric motorcycles, managed Kabaza operations, and
                  clean city rides with {RIDE_PRICING.partnerName}.
                </p>
              </Reveal>

              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <ClipReveal className="aspect-[16/11] rounded-[10px] bg-soft">
                  <PhotoPlaceholder
                    src="/images/taili-silver.jpg"
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    label="Taili Electric Motorcycle Silver"
                    aspectClass="h-full w-full"
                    variant="motorcycle"
                    className="rounded-none"
                  />
                </ClipReveal>
                <ClipReveal className="aspect-[16/11] rounded-[10px] bg-soft">
                  <PhotoPlaceholder
                    src="/images/taili-cutout.png"
                    fit="contain"
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    label="Taili Studio Profile"
                    aspectClass="h-full w-full"
                    variant="motorcycle"
                    className="rounded-none"
                  />
                </ClipReveal>
                <ClipReveal className="aspect-[16/11] rounded-[10px] bg-soft">
                  <PhotoPlaceholder
                    src="/images/taili-rhino.jpg"
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    label="Taili Kabaza Fleet"
                    aspectClass="h-full w-full"
                    variant="motorcycle"
                    className="rounded-none"
                  />
                </ClipReveal>
                <ClipReveal className="aspect-[16/11] rounded-[10px] bg-soft">
                  <PhotoPlaceholder
                    src="/images/taili-saibei.jpg"
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    label="Luvion x Vroom City Ride"
                    aspectClass="h-full w-full"
                    variant="motorcycle"
                    className="rounded-none"
                  />
                </ClipReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blue Movement Line Transition */}
      <div className="h-[2px] w-full bg-primary/15">
        <div className="movement-line movement-line-active h-full w-3/5 bg-primary" />
      </div>

      {/* 4. Taili — Sticky Product Immersion */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <TailiEditorialShowcase />
        </div>
      </section>

      {/* 5. Services — Interactive Typographic Index */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="scale">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Three Ways to Move
                </p>
                <h2 className="type-h2 mt-3 text-ink">
                  Choose your <span className="text-primary">journey.</span>
                </h2>
              </div>
              <EditorialLink href="/services" label="Explore all services" />
            </div>

            <ServicesEditorialIndex />
          </Reveal>
        </div>
      </section>

      {/* 6. Vroom — Full-Bleed Campaign + SVG Blue Route Line */}
      <section className="relative flex min-h-[72svh] w-full items-end overflow-hidden bg-ink py-20 md:py-28">
        <div className="scroll-parallax-bg absolute inset-0 z-0">
          <PhotoPlaceholder
            src="/images/taili-saibei.jpg"
            sizes="100vw"
            label="Luvion x Vroom Electric Rides in Lilongwe"
            aspectClass="h-full w-full"
            variant="hero"
            className="rounded-none"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#151312]/90 via-[#151312]/45 to-[#4B5AB2]/40"
        />

        {/* Decorative SVG Blue Movement Route Graphic */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          className="pointer-events-none absolute right-0 bottom-1/3 left-0 z-0 w-full opacity-45"
        >
          <path
            d="M0 140 C 260 140, 320 40, 600 75 C 880 110, 960 20, 1200 35"
            stroke="#A2A8D6"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle
            cx="600"
            cy="75"
            r="5"
            fill="#4B5AB2"
            stroke="#A2A8D6"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10">
          <Reveal variant="curtain">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-lilac">
                  {RIDE_PRICING.partnerName} / {LUVION_CONTACT.city}
                </p>
                <h2 className="type-h1-page text-white">
                  Your city.{" "}
                  <span className="text-sky-text">Your journey.</span>
                </h2>
              </div>

              <div className="flex flex-col items-start gap-5 lg:items-end">
                <p className="font-sans text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {RIDE_PRICING.rateDisplay}
                </p>
                <BlueCircleAction
                  href="/book-a-ride"
                  label="Book a ride"
                  tone="light"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Customer Stories & Highlights Wheel (Preserved Design) */}
      <section className="overflow-hidden bg-white py-24 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal>
            <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-2 text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Customer Stories
              </p>
              <h2 className="type-h2 text-ink">
                Five reasons <span className="text-primary">Lilongwe</span>{" "}
                moves with Luvion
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

      {/* 8. Special Full-Width Blue Action — Let's talk. */}
      <section className="w-full bg-primary text-white">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col justify-between gap-10 px-5 py-20 md:flex-row md:items-end md:px-10 md:py-28">
          <div className="space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-lilac">
              Area 33 Showroom &bull; {LUVION_CONTACT.phoneDisplay}
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-baseline gap-5"
            >
              <span className="font-heading text-5xl font-semibold tracking-tight text-white transition-colors duration-250 group-hover:text-sky-text sm:text-7xl">
                Let&apos;s talk.
              </span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-8 w-8 text-lilac transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-11 sm:w-11"
              >
                <path d="M4.5 11.5L11.5 4.5" />
                <path d="M5.5 4.5H11.5V10.5" />
              </svg>
            </Link>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-xs text-sm leading-relaxed text-sky-text md:text-right">
              Visit us at {LUVION_CONTACT.address} or message our team directly
              on WhatsApp.
            </p>
            <EditorialLink
              href={LUVION_CONTACT.whatsappBase}
              label={`WhatsApp ${LUVION_CONTACT.phoneDisplay}`}
              tone="light"
              external
            />
          </div>
        </div>
      </section>
    </div>
  );
}
