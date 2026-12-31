"use client";

import { useState } from "react";
import Link from "next/link";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const SLIDES = [
  {
    src: "/images/taili-silver.jpg",
    fit: "cover" as const,
    title: "Taili Electric Chassis",
    subtitle: "100% electric, built for Lilongwe roads",
    bg: "bg-soft",
  },
  {
    src: "/images/taili-rhino.jpg",
    fit: "cover" as const,
    title: "Daily Kabaza Fleet",
    subtitle: "Managed rider operations & collections",
    bg: "bg-soft",
  },
  {
    src: "/images/taili-leopard.jpg",
    fit: "cover" as const,
    title: "City Rides with Vroom",
    subtitle: "MK1,000 per km across Lilongwe",
    bg: "bg-soft",
  },
  {
    src: "/images/taili-orca.jpg",
    fit: "cover" as const,
    title: "Open-Frame Utility",
    subtitle: "Helmet, raincoat & charger included",
    bg: "bg-soft",
  },
];

export function HomeGalleryShowcase() {
  const [startIndex, setStartIndex] = useState(0);

  const visible = [
    SLIDES[startIndex % SLIDES.length],
    SLIDES[(startIndex + 1) % SLIDES.length],
    SLIDES[(startIndex + 2) % SLIDES.length],
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
      {/* Left 4 cols: 01 Our Value block matching reference */}
      <div className="space-y-5 lg:col-span-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white px-3.5 py-1 text-[11px] font-semibold text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>01 &bull; Why Electric</span>
        </span>

        <h3 className="font-heading text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
          Zero Fuel.
          <br />
          Built for Lilongwe.
        </h3>

        <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
          Reach up to 120 km per charge at 80 km/h top speed, with a 6–7 hour
          overnight charge and essential gear included.
        </p>

        <div className="pt-1">
          <Link
            href="/motorcycle"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-ink transition-all duration-200 hover:bg-primary-hover active:scale-[0.97]"
          >
            Own a bike
          </Link>
        </div>
      </div>

      {/* Right 8 cols: Staggered 3-photo strip + Prev/Next controls */}
      <div className="lg:col-span-8">
        <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-12">
          {/* Tall Spotlight Photo (5 cols) */}
          <div className="sm:col-span-5">
            <div className={`group overflow-hidden rounded-2xl border border-ink/10 ${visible[0].bg}`}>
              <PhotoPlaceholder
                src={visible[0].src}
                fit={visible[0].fit}
                sizes="(max-width: 640px) 100vw, 30vw"
                label={visible[0].title}
                aspectClass="aspect-[4/5]"
                variant="motorcycle"
                zoomOnHover
                className="rounded-none"
              />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-ink">
              {visible[0].title}
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              {visible[0].subtitle}
            </p>
          </div>

          {/* Offset Lower Middle Photo (3.5 -> 3 cols) */}
          <div className="sm:col-span-3 sm:mt-14">
            <div className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-soft">
              <PhotoPlaceholder
                src={visible[1].src}
                fit={visible[1].fit}
                sizes="(max-width: 640px) 100vw, 20vw"
                label={visible[1].title}
                aspectClass="aspect-[3/4]"
                variant="kabaza"
                zoomOnHover
                className="rounded-none"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/80 via-transparent to-transparent"
                />
                <p className="relative z-10 flex h-full items-end p-3.5 font-heading text-xs font-semibold text-white">
                  {visible[1].title}
                </p>
              </PhotoPlaceholder>
            </div>
          </div>

          {/* Offset Mid-Height Third Photo (4 cols) */}
          <div className="sm:col-span-4 sm:mt-6">
            <div className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-soft">
              <PhotoPlaceholder
                src={visible[2].src}
                fit={visible[2].fit}
                sizes="(max-width: 640px) 100vw, 25vw"
                label={visible[2].title}
                aspectClass="aspect-square"
                variant="ride"
                zoomOnHover
                className="rounded-none"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/75 via-transparent to-transparent"
                />
                <p className="relative z-10 flex h-full items-end p-3.5 font-heading text-xs font-semibold text-white">
                  {visible[2].title}
                </p>
              </PhotoPlaceholder>
            </div>

            {/* Prev / Next Controls aligned below third card like reference */}
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-soft active:scale-[0.97]"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-soft active:scale-[0.97]"
              >
                <span>Next</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
