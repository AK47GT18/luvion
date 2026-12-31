"use client";

import { useEffect, useRef, useState } from "react";
import { KABAZA_STEPS } from "@/lib/constants";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const STEP_PHOTOS = [
  { src: "/images/taili-cutout.png", fit: "contain" as const, label: "Buy Your Electric Bike" },
  { src: "/images/taili-silver.jpg", fit: "cover" as const, label: "Sign Management Agreement" },
  { src: "/images/taili-rhino.jpg", fit: "cover" as const, label: "Rider Assignment & Onboarding" },
  { src: "/images/taili-phoenix.jpg", fit: "cover" as const, label: "Daily Operations & Collections" },
  { src: "/images/taili-hero.jpg", fit: "cover" as const, label: "Agreed Monthly Returns" },
];

export function KabazaStepsPinned() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLButtonElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    for (const el of els) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const currentStep = KABAZA_STEPS[activeIndex] ?? KABAZA_STEPS[0];
  const currentPhoto = STEP_PHOTOS[activeIndex] ?? STEP_PHOTOS[0];

  return (
    <section className="bg-soft px-3 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] rounded-2xl border border-white/10 bg-ink bg-grid-dark px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Pinned Left Column on Desktop */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                Step-by-Step Process
              </span>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-4xl">
                How Kabaza Management works
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                You own the electric motorcycle. Luvion handles rider placement,
                daily operations, and collections — paying agreed monthly
                returns.
              </p>
            </div>

            {/* Active Step Indicator + Dynamic Taili Photo Stage */}
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#10253A]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 z-20 h-3 w-3 border-l border-t border-white/35"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-2.5 z-20 h-3 w-3 border-r border-t border-white/35"
              />

              <div className="relative aspect-[16/9] w-full bg-[#0D2136]">
                <PhotoPlaceholder
                  src={currentPhoto.src}
                  fit={currentPhoto.fit}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  label={currentPhoto.label}
                  aspectClass="h-full w-full"
                  variant="kabaza"
                  className="rounded-none bg-transparent"
                />
              </div>

              <div className="border-t border-white/10 p-5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  <span>Active Step</span>
                  <span className="tabular-nums">
                    {currentStep.step} / 0{KABAZA_STEPS.length}
                  </span>
                </div>
                <p className="mt-1.5 font-heading text-lg font-bold text-white">
                  {currentStep.title}
                </p>

                <div
                  aria-hidden="true"
                  className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300 ease-out"
                    style={{
                      width: `${((activeIndex + 1) / KABAZA_STEPS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Steps Column */}
          <div className="space-y-4 lg:col-span-7">
            {KABAZA_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative block w-full cursor-pointer rounded-xl border p-7 text-left transition-all duration-250 sm:p-8 ${
                    isActive
                      ? "border-primary/60 bg-[#122A42] shadow-lg"
                      : "border-white/10 bg-[#0F2134]/75 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors duration-200 ${
                        isActive
                          ? "bg-primary text-ink"
                          : "border border-white/20 bg-white/5 text-white/75"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
