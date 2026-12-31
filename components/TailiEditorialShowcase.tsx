"use client";

import { useState } from "react";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { BlueCircleAction, EditorialLink } from "./RollButton";
import { MOTORCYCLE_SPECS, RIDE_PRICING } from "@/lib/constants";

const MACHINE_CHAPTERS = [
  {
    tag: "Powertrain",
    title: "72V Brushless Hub Drive",
    detail:
      "Instant, silent torque engineered for Lilongwe hills and daily city traffic—with zero clutch, zero oil changes, and zero petrol queues.",
    spec: "Up to 80 km/h",
  },
  {
    tag: "Charging",
    title: "Overnight Home Charging",
    detail:
      "Plug into any standard household wall socket at night and wake up to a full battery every morning.",
    spec: "6–7 hrs · up to 120 km",
  },
  {
    tag: "Control",
    title: "Hydraulic Discs & Digital Cockpit",
    detail:
      "Front and rear hydraulic disc brakes, LED headlight, digital speed display, and an extended step-through utility frame.",
    spec: "Front + Rear Disc",
  },
];

export function TailiEditorialShowcase() {
  const [distanceKm, setDistanceKm] = useState(5);
  const estimatedFare = `MK${(distanceKm * RIDE_PRICING.ratePerKm).toLocaleString("en-US")}`;

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Left Sticky Visual Stage (7 cols) */}
      <div className="lg:sticky lg:top-24 lg:col-span-7">
        <div className="flex items-center justify-between pb-4">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
            The Electric Motorcycle
          </span>
          <span className="font-mono text-xs text-ink-muted">
            Taili 72V &bull; Lilongwe
          </span>
        </div>
        {/* Blue Movement Line */}
        <div className="h-[2px] w-full bg-primary/20">
          <div className="movement-line movement-line-active h-full w-2/5 bg-primary" />
        </div>

        <div className="group relative mt-6 aspect-[16/11] w-full overflow-hidden rounded-[8px] bg-soft">
          <PhotoPlaceholder
            src="/images/taili-cutout.png"
            fit="contain"
            sizes="(max-width: 1024px) 100vw, 58vw"
            label="Luvion Taili 100% Electric Motorcycle"
            aspectClass="h-full w-full"
            variant="motorcycle"
            zoomOnHover
            className="rounded-none"
          />

          {/* Subtle Technical Annotation Overlay */}
          <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-ink/70">
            <span>Direct-Drive Hub</span>
            <span>{MOTORCYCLE_SPECS.priceDisplay}</span>
          </div>
        </div>

        {/* Open Horizontal Spec Annotations */}
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border-subtle pt-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Output
            </p>
            <p className="mt-1 font-sans text-base font-semibold text-ink">
              72V Electric
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Braking
            </p>
            <p className="mt-1 font-sans text-base font-semibold text-ink">
              Hydraulic Disc
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Included
            </p>
            <p className="mt-1 font-sans text-base font-semibold text-ink">
              Helmet &amp; Charger
            </p>
          </div>
        </div>
      </div>

      {/* Right Scrolling Editorial Narrative & Fare Estimator (5 cols) */}
      <div className="flex flex-col gap-12 lg:col-span-5 lg:pt-10">
        <div>
          <h2 className="type-h2 text-ink">
            Meet the{" "}
            <span className="italic text-primary">Taili.</span>
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ink-muted">
            Electric. Practical. Ready. Built on a step-through utility frame
            for effortless city riding across Lilongwe.
          </p>
          <div className="mt-6 flex items-baseline gap-4 border-y border-border-subtle py-4">
            <span className="font-sans text-2xl font-semibold text-ink tabular-nums">
              {MOTORCYCLE_SPECS.priceDisplay}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-primary">
              Complete Ownership Package
            </span>
          </div>
        </div>

        {/* Scrolling Engineering Chapters */}
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {MACHINE_CHAPTERS.map((chapter) => (
            <div key={chapter.tag} className="py-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                  {chapter.tag}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {chapter.spec}
                </span>
              </div>
              <h3 className="mt-3 font-sans text-xl font-semibold tracking-tight text-ink">
                {chapter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {chapter.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Open Vroom Fare Estimator (No Boxed Card) */}
        <div id="ride-estimator" className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
              {RIDE_PRICING.partnerName} Fare Estimator
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {RIDE_PRICING.rateDisplay}
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <label
              htmlFor="home-km-slider"
              className="text-sm font-medium text-ink"
            >
              Trip distance:{" "}
              <span className="font-semibold tabular-nums">
                {distanceKm} km
              </span>
            </label>
            <span className="font-sans text-2xl font-semibold text-primary tabular-nums">
              {estimatedFare}
            </span>
          </div>

          <input
            id="home-km-slider"
            type="range"
            min={1}
            max={25}
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-[4px] bg-border-subtle accent-primary"
          />

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <BlueCircleAction
              href="/motorcycle"
              label="Explore specifications"
            />
            <EditorialLink
              href={`/book-a-ride?distance=${distanceKm}`}
              label="Book this ride"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
