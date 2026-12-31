"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    num: "01",
    q: "How much is the Luvion electric motorcycle and what is included?",
    a: "The 100% electric motorcycle is MK4,500,000. Every purchase includes a protective helmet, a weatherproof raincoat, and a home wall charger.",
  },
  {
    num: "02",
    q: "What are the speed, range, and charging specifications?",
    a: "Top speed is 80 km/h with a range of up to 120 km per charge. It charges overnight in 6–7 hours using a standard socket.",
  },
  {
    num: "03",
    q: "How does Kabaza Management work?",
    a: "You buy the electric motorcycle and sign a management agreement with Luvion Group. Luvion handles the rider, daily operations, and collections, paying you agreed monthly returns.",
  },
  {
    num: "04",
    q: "How much does it cost to book a ride in Lilongwe?",
    a: "City rides in Lilongwe are MK1,000 per km, delivered in mobility partnership with Vroom. You can estimate your fare and book directly via WhatsApp.",
  },
  {
    num: "05",
    q: "Where is Luvion Group located?",
    a: "We are located in Area 33, near Kamuzu Central Hospital Roundabout (opposite KUHeS side) in Lilongwe, Malawi. Phone or WhatsApp us on +265 888 26 15 03.",
  },
];

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col divide-y divide-[#BDC8D1] border-t border-b border-[#BDC8D1]">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.num} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-[13px] font-medium text-accent tabular-nums">
                  {item.num}
                </span>
                <span className="text-base font-semibold text-ink">
                  {item.q}
                </span>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={`shrink-0 text-[#3E484F] transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen
                  ? "mt-3 grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pl-10 text-[15px] leading-6 text-[#3E484F]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
