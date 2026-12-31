"use client";

import { useState } from "react";

const ITEMS = [
  {
    num: "01",
    title: "Electric Motorcycle Sales",
    body: "Purchase a 100% electric motorcycle for MK4,500,000 — complete with an 80 km/h top speed, up to 120 km per charge, and a protective helmet, raincoat, and home charger included.",
  },
  {
    num: "02",
    title: "Kabaza Management",
    body: "Buy a bike and sign a management agreement with Luvion Group. Our team handles the rider, daily operations, and collections while paying you agreed monthly returns.",
  },
  {
    num: "03",
    title: "Lilongwe City Rides (Vroom)",
    body: "Book clean, quiet electric rides across Lilongwe at MK1,000 per km, delivered through our mobility partnership with Vroom.",
  },
  {
    num: "04",
    title: "Overnight Charging & Area 33 Hub",
    body: "Plug into a standard wall socket for a 6–7 hour overnight charge, backed by local support at our Area 33 office near Kamuzu Central Hospital Roundabout (opposite KUHeS side).",
  },
];

export function HomeServicesAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#BDC8D1] border-t border-b border-[#BDC8D1]">
      {ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.num} className="py-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="grid w-full grid-cols-12 items-center gap-4 text-left"
            >
              <span className="col-span-2 font-mono text-[13px] font-medium text-accent tabular-nums lg:col-span-4">
                {item.num}
              </span>
              <span className="col-span-9 font-heading text-xl font-medium text-ink lg:col-span-7 lg:text-2xl">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className={`col-span-1 text-right font-mono text-xl text-[#3E484F] transition-transform duration-150 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] pt-4 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="grid grid-cols-12 gap-4 overflow-hidden">
                <div className="hidden lg:col-span-4 lg:block" />
                <p className="col-span-12 text-[15px] leading-6 text-[#3E484F] lg:col-span-7">
                  {item.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
