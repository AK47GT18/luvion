"use client";

import { useState } from "react";
import Link from "next/link";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { MOTORCYCLE_SPECS, RIDE_PRICING } from "@/lib/constants";

const SERVICES = [
  {
    id: "own",
    title: "Own a motorcycle",
    subtitle: `Personal ownership · ${MOTORCYCLE_SPECS.priceDisplay}`,
    description:
      "Own a 100% electric Taili motorcycle with protective helmet, weatherproof raincoat, and standard home charger included.",
    src: "/images/taili-silver.jpg",
    href: "/motorcycle",
    cta: "Explore Taili",
  },
  {
    id: "kabaza",
    title: "Kabaza management",
    subtitle: "Managed motorcycle operations",
    description:
      "Purchase a motorcycle and sign a management agreement. Luvion oversees rider placement, daily operations, and scheduled servicing.",
    src: "/images/taili-rhino.jpg",
    href: "/kabaza-management",
    cta: "View Kabaza program",
  },
  {
    id: "vroom",
    title: "Vroom rides",
    subtitle: `On-demand city journeys · ${RIDE_PRICING.rateDisplay}`,
    description:
      "Quiet, zero-emission rides across Lilongwe booked directly via WhatsApp in mobility partnership with Vroom.",
    src: "/images/taili-saibei.jpg",
    href: "/book-a-ride",
    cta: "Book a ride",
  },
];

export function ServicesEditorialIndex() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Left: Typographic Index (7 cols) */}
      <div className="lg:col-span-7">
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                onFocus={() => setActiveId(service.id)}
                className="group py-7 transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isActive}
                    className="flex flex-col items-start text-left focus-visible:outline-none"
                  >
                    <span
                      className={`font-editorial text-3xl tracking-tight transition-colors duration-250 sm:text-5xl ${
                        isActive
                          ? "italic text-primary"
                          : "text-ink group-hover:text-primary"
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                      {service.subtitle}
                    </span>
                  </button>

                  <Link
                    href={service.href}
                    aria-label={`${service.title} — ${service.cta}`}
                    className={`mt-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-250 ${
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-ink/20 text-ink group-hover:border-primary group-hover:text-primary"
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="arrow-turn h-4 w-4"
                    >
                      <path d="M4.5 11.5L11.5 4.5" />
                      <path d="M5.5 4.5H11.5V10.5" />
                    </svg>
                  </Link>
                </div>

                {/* Natural expansion on mobile; clean inline description on active */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isActive
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                      {service.description}
                    </p>
                    <div className="mt-4 lg:hidden">
                      <div className="mb-3 aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-soft">
                        <PhotoPlaceholder
                          src={service.src}
                          sizes="100vw"
                          label={service.title}
                          aspectClass="h-full w-full"
                          variant="motorcycle"
                          className="rounded-none"
                        />
                      </div>
                    </div>
                    <Link
                      href={service.href}
                      className="editorial-underline mt-3 inline-flex items-center gap-2 pb-1 text-sm font-medium text-ink hover:text-primary"
                    >
                      <span>{service.cta}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Crossfading Accompanying Photograph (Desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-soft">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <div
                key={service.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                }`}
              >
                <PhotoPlaceholder
                  src={service.src}
                  sizes="42vw"
                  label={service.title}
                  aspectClass="h-full w-full"
                  variant="motorcycle"
                  className="rounded-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
