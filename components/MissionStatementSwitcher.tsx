"use client";

import { useEffect, useState } from "react";
import { LUVION_CONTACT } from "@/lib/constants";

const STATEMENTS = [
  {
    id: "mission",
    label: "Our Mission",
    lead: "“Our mission is to make fuel-free electric mobility practical for every rider in Lilongwe —",
    highlight:
      "combining dependable 72V range, transparent pricing, and hands-on local support",
    tail: "from our Area 33 hub.”",
  },
  {
    id: "vision",
    label: "Our Vision",
    lead: "“We envision quieter, cleaner Malawian streets where daily commuters and Kabaza owners",
    highlight:
      "move without fuel queues, unpredictable running costs, or noisy petrol engines",
    tail: "every single day.”",
  },
];

export function MissionStatementSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STATEMENTS.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [paused]);

  const current = STATEMENTS[activeIndex];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24"
    >
      {/* Top Switcher Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          {STATEMENTS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`border-b-2 pb-1 font-mono text-xs uppercase tracking-[0.2em] transition-all duration-250 ${
                  active
                    ? "border-white font-semibold text-white"
                    : "border-transparent text-lilac/70 hover:text-white"
                }`}
              >
                0{idx + 1} &bull; {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/80 transition-colors hover:text-white"
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>

      {/* Animated Statement Text */}
      <div key={current.id} className="animate-fare-pop max-w-4xl space-y-6">
        <blockquote className="type-statement text-white">
          {current.lead}{" "}
          <span className="text-sky-text">{current.highlight}</span>{" "}
          {current.tail}
        </blockquote>
        <div className="pt-2">
          <p className="text-base font-semibold text-white">
            {LUVION_CONTACT.company}
          </p>
          <p className="text-sm text-lilac">
            {LUVION_CONTACT.address} &middot; {LUVION_CONTACT.city}
          </p>
        </div>
      </div>
    </div>
  );
}
