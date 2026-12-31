"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const WHEEL_ITEMS = [
  {
    tag: "01 • Ownership",
    text: "Buy a 100% electric motorcycle for MK4,500,000 — complete with a protective helmet, weatherproof raincoat, and home charger.",
    author: "Complete Package",
    thumb: "/images/taili-silver.jpg",
  },
  {
    tag: "02 • Performance",
    text: "Reach up to 80 km/h top speed and up to 120 km per charge across Lilongwe without waiting in fuel station queues.",
    author: "80 km/h • 120 km",
    thumb: "/images/taili-hero.jpg",
  },
  {
    tag: "03 • Charging",
    text: "Plug into a standard wall socket for a simple 6–7 hour overnight charge and start every morning with a full battery.",
    author: "6–7 hr Overnight",
    thumb: "/images/taili-orca.jpg",
  },
  {
    tag: "04 • Kabaza",
    text: "Purchase a bike, sign a management agreement, and Luvion handles the rider, daily operations, and collections for monthly returns.",
    author: "Kabaza Management",
    thumb: "/images/taili-rhino.jpg",
  },
  {
    tag: "05 • Vroom Rides",
    text: "Book clean, quiet electric rides anywhere in Lilongwe at MK1,000 per km in mobility partnership with Vroom.",
    author: "MK1,000 per km",
    thumb: "/images/taili-saibei.jpg",
  },
];

const VISIBLE_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

export function HomeHighlightsWheel() {
  const total = WHEEL_ITEMS.length;
  const [virtualActive, setVirtualActive] = useState(2);
  const [paused, setPaused] = useState(false);
  const [cardGap, setCardGap] = useState(295);

  useEffect(() => {
    const updateGap = () => {
      if (window.innerWidth < 640) {
        setCardGap(290);
      } else if (window.innerWidth < 1024) {
        setCardGap(305);
      } else {
        setCardGap(305);
      }
    };
    updateGap();
    window.addEventListener("resize", updateGap);
    return () => window.removeEventListener("resize", updateGap);
  }, []);

  // Advance every 3.8s: ~700ms smooth glide + ~3.1s pause in the forefront
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setVirtualActive((prev) => prev + 1);
    }, 3800);

    return () => clearInterval(timer);
  }, [paused]);

  const activeIndex = ((virtualActive % total) + total) % total;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="select-none"
    >
      {/* Infinite Curved Wheel Stage (Responsive Mobile, Tablet & Desktop) */}
      <div className="relative mx-auto flex h-[380px] w-full max-w-[1280px] items-center justify-center overflow-hidden sm:h-[400px]">
        {/* Light edge fade so off-screen slots enter/exit smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-8 bg-gradient-to-r from-white to-transparent sm:w-14"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-8 bg-gradient-to-l from-white to-transparent sm:w-14"
        />

        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIdx = virtualActive + offset;
          const itemIdx = ((virtualIdx % total) + total) % total;
          const item = WHEEL_ITEMS[itemIdx];
          const abs = Math.abs(offset);
          const isCenter = offset === 0;

          const translateX = offset * cardGap;
          const translateY = isCenter ? -16 : abs === 1 ? 12 : abs === 2 ? 42 : 76;
          const rotateDeg = offset * 4;
          const scale = isCenter ? 1.1 : abs === 1 ? 0.92 : abs === 2 ? 0.84 : 0.78;
          const opacity = abs >= 3 ? 0 : isCenter ? 1 : abs === 1 ? 0.88 : 0.72;
          const zIndex = isCenter ? 35 : 25 - abs * 6;

          return (
            <button
              key={virtualIdx}
              type="button"
              onClick={() => setVirtualActive((prev) => prev + offset)}
              aria-pressed={isCenter}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={`absolute flex h-[295px] w-[275px] flex-col justify-between rounded-2xl border bg-white p-6 text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[310px] sm:w-[300px] ${
                isCenter
                  ? "border-ink/15 shadow-2xl"
                  : "border-[#BDC8D1]/80 shadow-sm"
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  {/* 5 Gold Stars at Top Left */}
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <svg
                        key={starIdx}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>

                  <span
                    className={`text-[11px] font-semibold ${
                      isCenter ? "text-ink" : "text-[#3E484F]"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-ink">
                  {item.text}
                </p>
              </div>

              <div className="flex items-end justify-between gap-2 pt-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-ice">
                    <Image
                      src={item.thumb}
                      alt={item.author}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs font-bold text-ink sm:text-sm">
                    {item.author}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="font-heading text-3xl leading-none text-[#3E484F]/25"
                >
                  &rdquo;
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Centered Wheel Controls & Progress Bar */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setVirtualActive((prev) => prev - 1)}
            aria-label="Previous highlight"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#BDC8D1] bg-white text-base text-ink transition-colors hover:border-accent hover:text-accent"
          >
            &lsaquo;
          </button>

          <div className="relative h-1.5 w-32 overflow-hidden rounded-full bg-[#DEE3E8]">
            <div
              className="h-full rounded-full bg-ink transition-transform duration-300"
              style={{
                width: `${100 / total}%`,
                transform: `translateX(${activeIndex * 100}%)`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setVirtualActive((prev) => prev + 1)}
            aria-label="Next highlight"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#BDC8D1] bg-white text-base text-ink transition-colors hover:border-accent hover:text-accent"
          >
            &rsaquo;
          </button>
        </div>

        <Link
          href="/contact"
          className="text-xs font-medium text-[#3E484F] underline underline-offset-4 transition-colors hover:text-accent"
        >
          Visit Area 33 Showroom &rarr;
        </Link>
      </div>
    </div>
  );
}
