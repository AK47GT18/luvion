"use client";

import { useEffect, useRef, useState } from "react";
import { KABAZA_STEPS } from "@/lib/constants";
import { KabazaStepIllustration } from "./KabazaStepIllustration";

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

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Pinned Left Column on Desktop */}
          <div className="space-y-8 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Step-by-Step Process
              </p>
              <h2 className="type-h2 mt-2 text-ink">
                How Kabaza Management{" "}
                <span className="text-primary">works.</span>
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-ink-muted sm:text-base">
                You own the electric motorcycle. Luvion handles rider placement,
                daily operations, and collections — paying agreed monthly
                returns.
              </p>
            </div>

            {/* Clean Cutout Cartoon Stage (No Box, No Borders) */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full max-w-[360px]">
                <KabazaStepIllustration
                  step={currentStep.step}
                  className="h-full w-full transition-all duration-300"
                />
              </div>

              <div className="max-w-[360px] space-y-2.5">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  <span>Step {currentStep.step}</span>
                  <span className="tabular-nums text-ink-muted">
                    {currentStep.step} / 0{KABAZA_STEPS.length}
                  </span>
                </div>
                <p className="font-sans text-lg font-semibold text-ink">
                  {currentStep.title}
                </p>
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full overflow-hidden bg-border-subtle"
                >
                  <div
                    className="h-full bg-primary transition-all duration-300 ease-out"
                    style={{
                      width: `${((activeIndex + 1) / KABAZA_STEPS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Unboxed Hairline-Divided Steps Column */}
          <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
            {KABAZA_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  data-step-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={`group flex w-full items-start gap-6 py-7 pl-4 text-left transition-colors duration-250 ${
                    isActive
                      ? "border-l-2 border-primary bg-soft/45"
                      : "border-l-2 border-transparent hover:bg-soft/25"
                  }`}
                >
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] tabular-nums transition-colors ${
                      isActive ? "text-primary" : "text-ink-muted"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="space-y-1.5">
                    <h3
                      className={`font-sans text-xl font-semibold tracking-tight transition-colors ${
                        isActive
                          ? "text-ink"
                          : "text-ink/80 group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.7] text-ink-muted sm:text-[15px]">
                      {item.description}
                    </p>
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
