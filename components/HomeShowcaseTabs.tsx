"use client";

import { useState } from "react";
import Link from "next/link";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { MOTORCYCLE_SPECS, RIDE_PRICING, buildWhatsAppUrl } from "@/lib/constants";

export function HomeShowcaseTabs() {
  const [mode, setMode] = useState<"own" | "kabaza">("own");
  const [distanceKm, setDistanceKm] = useState(5);

  const estimatedFare = `MK${(distanceKm * RIDE_PRICING.ratePerKm).toLocaleString("en-US")}`;

  return (
    <div>
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Flagship Model
          </p>
          <h2 className="type-h2 text-ink">
            Meet the <span className="italic text-primary">Taili Electric</span>
          </h2>
        </div>

        <div className="inline-flex self-start rounded-[8px] border border-border-subtle bg-white p-1">
          <button
            type="button"
            onClick={() => setMode("own")}
            className={`rounded-[6px] px-5 py-2 text-sm font-medium transition-colors duration-150 ${
              mode === "own"
                ? "bg-primary text-white shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Own the Bike
          </button>
          <button
            type="button"
            onClick={() => setMode("kabaza")}
            className={`rounded-[6px] px-5 py-2 text-sm font-medium transition-colors duration-150 ${
              mode === "kabaza"
                ? "bg-primary text-white shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Ride &amp; Kabaza
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Studio Stage + 4 Core Numbers */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div className="group aspect-[4/3] overflow-hidden rounded-[10px] border border-border-subtle bg-white p-6">
            <PhotoPlaceholder
              src="/images/taili-cutout.png"
              fit="contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
              label="Luvion Taili 100% Electric Motorcycle"
              aspectClass="h-full w-full"
              variant="motorcycle"
              zoomOnHover
              className="rounded-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-ink/10 pt-5 sm:grid-cols-4">
            <div>
              <p className="font-heading text-xl font-semibold text-ink">
                72V
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">Hub Motor</p>
            </div>
            <div>
              <p className="font-heading text-xl font-semibold text-ink">
                Hydraulic
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">Disc Brakes</p>
            </div>
            <div>
              <p className="font-heading text-xl font-semibold text-ink">
                LED
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">Digital Cockpit</p>
            </div>
            <div>
              <p className="font-heading text-xl font-semibold text-ink">
                Step-Thru
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">Flat Floorboard</p>
            </div>
          </div>
        </div>

        {/* Right: Mode Panel (Zero Repeated Stats) */}
        <div id="ride-estimator" className="flex flex-col lg:col-span-6">
          {mode === "own" ? (
            <div className="flex h-full flex-col justify-between gap-6 rounded-[10px] border border-border-subtle bg-white p-6 md:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
                  <span className="rounded-[6px] bg-primary px-3 py-1 text-xs font-semibold text-white">
                    Complete Package
                  </span>
                  <span className="font-heading text-xl font-bold text-ink tabular-nums">
                    {MOTORCYCLE_SPECS.priceDisplay}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-semibold leading-tight text-ink lg:text-3xl">
                  Built for Lilongwe roads
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  Engineered on a step-through utility frame with an extended
                  dual-rider saddle, anti-theft alarm, and everyday protective
                  gear in the box.
                </p>

                <div className="my-1 divide-y divide-ink/10 border-t border-b border-ink/10">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm font-semibold text-ink">
                      Powertrain
                    </span>
                    <span className="text-right text-xs font-medium text-ink-muted sm:text-sm">
                      Brushless Hub Motor
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm font-semibold text-ink">
                      Braking &amp; Display
                    </span>
                    <span className="text-right text-xs font-medium text-ink-muted sm:text-sm">
                      Hydraulic Discs &amp; Digital LCD
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm font-semibold text-ink">
                      Included in Package
                    </span>
                    <span className="text-right text-xs font-medium text-ink-muted sm:text-sm">
                      Helmet, Raincoat &amp; Charger
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/motorcycle"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-ink transition-colors duration-150 hover:bg-primary-hover"
                >
                  Order for Personal Use
                </Link>
                <button
                  type="button"
                  onClick={() => setMode("kabaza")}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  Estimate Ride &amp; Kabaza
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-[#EEF7FF] p-6 md:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                  <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-ink">
                    {RIDE_PRICING.partnerName} Partnership &amp; Kabaza
                  </span>
                  <span className="font-heading text-lg font-bold text-accent tabular-nums">
                    {RIDE_PRICING.rateDisplay}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-semibold leading-tight text-ink lg:text-3xl">
                  Lilongwe Ride Fare Estimator
                </h3>

                <div className="flex flex-col gap-4 rounded-xl bg-white p-5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="home-ride-slider"
                      className="text-sm font-semibold text-ink"
                    >
                      Estimated trip distance
                    </label>
                    <span className="font-heading text-lg font-bold text-accent tabular-nums">
                      {distanceKm} km
                    </span>
                  </div>
                  <input
                    id="home-ride-slider"
                    type="range"
                    min={1}
                    max={40}
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="w-full cursor-pointer accent-accent"
                  />
                  <div className="grid grid-cols-2 gap-4 border-t border-ink/10 pt-3">
                    <div>
                      <p className="text-xs text-ink-muted">
                        Estimated Fare (MK1,000/km)
                      </p>
                      <p className="font-heading text-xl font-bold text-accent tabular-nums">
                        {estimatedFare}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-muted">Kabaza Program</p>
                      <p className="text-sm font-semibold text-ink">
                        Agreed Monthly Returns
                      </p>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-ink/10">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <span className="text-sm font-semibold text-ink">
                      Kabaza Management
                    </span>
                    <span className="text-xs text-ink-muted">
                      Luvion handles rider &amp; collections
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Luvion Group, I would like to book a ${distanceKm} km electric ride in Lilongwe (Estimated fare: ${estimatedFare} at MK1,000/km).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-ink transition-colors duration-150 hover:bg-primary-hover"
                >
                  Book Ride on WhatsApp
                </a>
                <Link
                  href="/kabaza-management"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  Kabaza Details
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
