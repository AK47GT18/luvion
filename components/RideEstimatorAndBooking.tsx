"use client";

import { useRef, useState, type FormEvent } from "react";
import { RIDE_PRICING, buildWhatsAppUrl } from "@/lib/constants";

const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,18}$/;
const QUICK_DISTANCES = [2, 5, 10, 15, 25];

export function RideEstimatorAndBooking() {
  const [distanceKm, setDistanceKm] = useState<number>(5);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [when, setWhen] = useState("");
  const [swapped, setSwapped] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shaking, setShaking] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [waLink, setWaLink] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const safeKm = Number.isFinite(distanceKm) && distanceKm > 0 ? distanceKm : 1;
  const estimatedFare = safeKm * RIDE_PRICING.ratePerKm;
  const formattedFare = `MK${estimatedFare.toLocaleString("en-US")}`;

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === "success") setStatus("idle");
  };

  const triggerShake = (fields: string[]) => {
    setShaking({});
    requestAnimationFrame(() => {
      const nextShake: Record<string, boolean> = {};
      for (const k of fields) nextShake[k] = true;
      setShaking(nextShake);
      setTimeout(() => setShaking({}), 320);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const invalid: string[] = [];

    if (!NAME_REGEX.test(name.trim())) {
      nextErrors.name = "Enter your full name (letters only).";
      invalid.push("name");
    }
    if (!PHONE_REGEX.test(phone.trim()) || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Enter a valid phone or WhatsApp number.";
      invalid.push("phone");
    }
    if (pickup.trim().length < 2) {
      nextErrors.pickup = "Enter a pickup location in Lilongwe.";
      invalid.push("pickup");
    }
    if (dropoff.trim().length < 2) {
      nextErrors.dropoff = "Enter a drop-off destination.";
      invalid.push("dropoff");
    }
    if (when.trim().length < 2) {
      nextErrors.when = "Enter your preferred pickup time.";
      invalid.push("when");
    }
    if (!Number.isFinite(distanceKm) || distanceKm < 1 || distanceKm > 200) {
      nextErrors.distance = "Enter a valid distance between 1 and 200 km.";
      invalid.push("distance");
    }

    if (invalid.length > 0) {
      setErrors(nextErrors);
      triggerShake(invalid);
      const el = formRef.current?.querySelector<HTMLElement>(
        `[name="${invalid[0]}"]`
      );
      el?.focus();
      return;
    }

    setStatus("submitting");
    const message = [
      "Hello Luvion Group, I would like to book an electric ride in Lilongwe (Vroom mobility partnership).",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Pickup: ${pickup.trim()}`,
      `Drop-off: ${dropoff.trim()}`,
      `Preferred time: ${when.trim()}`,
      `Estimated distance: ${safeKm} km`,
      `Estimated fare: ${formattedFare} (at MK1,000/km)`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    setWaLink(url);

    setTimeout(() => {
      setStatus("success");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 400);
  };

  const inputClass =
    "underline-input w-full bg-transparent border-0 border-b border-[#BDC8D1] px-0 py-2.5 text-[15px] leading-[24px] text-ink placeholder:text-[#3E484F]/60 transition-colors focus:border-primary aria-[invalid=true]:border-[#BA1A1A]";

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Left: Clean Editorial Fare Estimator (No Box, Matching Contact Us Left Column) */}
      <div className="flex flex-col justify-between gap-12 lg:col-span-5">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Fare Estimator
          </p>
          <p
            key={formattedFare}
            aria-live="polite"
            className="animate-fare-pop mt-3 font-heading text-5xl font-semibold tracking-tight text-ink tabular-nums sm:text-6xl"
          >
            {formattedFare}
          </p>
          <p className="mt-2 font-mono text-xs text-ink-muted tabular-nums">
            {safeKm} km &times; {RIDE_PRICING.rateDisplay}
          </p>

          {/* Clean Distance Slider */}
          <div className="mt-8 max-w-sm">
            <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
              <label htmlFor="ride-distance-range">Adjust distance</label>
              <span className="font-mono font-semibold text-primary tabular-nums">
                {safeKm} km
              </span>
            </div>
            <input
              id="ride-distance-range"
              type="range"
              min={1}
              max={40}
              step={1}
              value={Math.min(40, safeKm)}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-[#BDC8D1] accent-primary"
            />
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {QUICK_DISTANCES.map((km) => {
                const active = safeKm === km;
                return (
                  <button
                    key={km}
                    type="button"
                    onClick={() => setDistanceKm(km)}
                    className={`border-b pb-0.5 font-mono text-xs transition-all duration-200 active:scale-[0.95] ${
                      active
                        ? "border-primary font-semibold text-primary"
                        : "border-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    {km} km
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bare 2x2 Summary Metadata (Matching Contact Us) */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 pt-4 lg:pt-12">
          <div>
            <p className="text-xs font-medium text-ink-muted">Published Rate</p>
            <p className="mt-1 text-[15px] leading-[24px] text-ink">
              {RIDE_PRICING.rateDisplay}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Partner</p>
            <p className="mt-1 text-[15px] leading-[24px] text-ink">
              {RIDE_PRICING.partnerName}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Service Area</p>
            <p className="mt-1 text-[15px] leading-[24px] text-ink">
              {RIDE_PRICING.serviceArea}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Dispatch</p>
            <p className="mt-1 text-[15px] leading-[24px] text-ink">
              WhatsApp Direct
            </p>
          </div>
        </div>
      </div>

      {/* Right: Clean Underline Booking Form (Matching ContactForm Lines) */}
      <div className="lg:col-span-7">
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          aria-label="Book an electric ride"
          className="flex flex-col gap-8"
        >
          {/* Row 1: Full Name | Phone / WhatsApp */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className={shaking.name ? "animate-shake" : ""}>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium tracking-[0.2px] text-ink">
                  Full Name <span aria-hidden="true">*</span>
                </span>
                <input
                  id="ride-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Chisomo Banda"
                  value={name}
                  aria-invalid={errors.name ? "true" : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError("name");
                  }}
                  className={inputClass}
                />
              </label>
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className={shaking.phone ? "animate-shake" : ""}>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium tracking-[0.2px] text-ink">
                  Phone / WhatsApp <span aria-hidden="true">*</span>
                </span>
                <input
                  id="ride-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="+265 888 ..."
                  value={phone}
                  aria-invalid={errors.phone ? "true" : undefined}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  className={inputClass}
                />
              </label>
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Pickup Location | Drop-off Destination + Swap */}
          <div className="space-y-2">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setPickup(dropoff);
                  setDropoff(pickup);
                  setSwapped((prev) => !prev);
                }}
                aria-label="Swap pickup and drop-off locations"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-primary active:scale-[0.96]"
              >
                <span
                  aria-hidden="true"
                  className={`inline-block transition-transform duration-300 ${
                    swapped ? "rotate-180" : "rotate-0"
                  }`}
                >
                  &#8645;
                </span>
                <span>Swap locations</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className={shaking.pickup ? "animate-shake" : ""}>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium tracking-[0.2px] text-ink">
                    Pickup Location <span aria-hidden="true">*</span>
                  </span>
                  <input
                    id="ride-pickup"
                    name="pickup"
                    type="text"
                    required
                    placeholder="Area 33, Lilongwe"
                    value={pickup}
                    aria-invalid={errors.pickup ? "true" : undefined}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      clearError("pickup");
                    }}
                    className={inputClass}
                  />
                </label>
                {errors.pickup && (
                  <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                    {errors.pickup}
                  </p>
                )}
              </div>

              <div className={shaking.dropoff ? "animate-shake" : ""}>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium tracking-[0.2px] text-ink">
                    Drop-off Destination <span aria-hidden="true">*</span>
                  </span>
                  <input
                    id="ride-dropoff"
                    name="dropoff"
                    type="text"
                    required
                    placeholder="City Centre, Lilongwe"
                    value={dropoff}
                    aria-invalid={errors.dropoff ? "true" : undefined}
                    onChange={(e) => {
                      setDropoff(e.target.value);
                      clearError("dropoff");
                    }}
                    className={inputClass}
                  />
                </label>
                {errors.dropoff && (
                  <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                    {errors.dropoff}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Row 3: Preferred Pickup Time | Distance (km) */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className={shaking.when ? "animate-shake" : ""}>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium tracking-[0.2px] text-ink">
                  Preferred Pickup Time <span aria-hidden="true">*</span>
                </span>
                <input
                  id="ride-when"
                  name="when"
                  type="text"
                  required
                  placeholder="Now, or 2:30 PM"
                  value={when}
                  aria-invalid={errors.when ? "true" : undefined}
                  onChange={(e) => {
                    setWhen(e.target.value);
                    clearError("when");
                  }}
                  className={inputClass}
                />
              </label>
              {errors.when && (
                <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                  {errors.when}
                </p>
              )}
            </div>

            <div>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium tracking-[0.2px] text-ink">
                  Estimated Distance (km) <span aria-hidden="true">*</span>
                </span>
                <input
                  id="ride-distance-input"
                  name="distance"
                  type="text"
                  inputMode="numeric"
                  required
                  placeholder="5"
                  value={distanceKm === 0 ? "" : String(distanceKm)}
                  aria-invalid={errors.distance ? "true" : undefined}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "");
                    setDistanceKm(digits ? Math.min(200, Number(digits)) : 0);
                    clearError("distance");
                  }}
                  className={inputClass}
                />
              </label>
              {errors.distance && (
                <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
                  {errors.distance}
                </p>
              )}
            </div>
          </div>

          {/* Submit Row — Bright Blue CTA matching ContactForm */}
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="roll-group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[8px] bg-primary px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-primary-hover active:scale-[0.99] disabled:opacity-70"
            >
              {status === "submitting" && (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  />
                  <span>Opening WhatsApp...</span>
                </>
              )}
              {status === "success" && (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13L9 17L19 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-check-draw"
                    />
                  </svg>
                  <span>Ride Request Ready on WhatsApp</span>
                </>
              )}
              {status === "idle" && (
                <>
                  <span>Book Ride ({formattedFare})</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="arrow-turn h-3.5 w-3.5 shrink-0"
                  >
                    <path d="M4.5 11.5L11.5 4.5" />
                    <path d="M5.5 4.5H11.5V10.5" />
                  </svg>
                </>
              )}
            </button>

            <span className="font-mono text-xs text-ink-muted">
              Opens WhatsApp with your trip details
            </span>
          </div>

          {status === "success" && waLink && (
            <div
              role="status"
              className="border-t border-border-subtle pt-4 text-sm text-ink"
            >
              Your ride request ({safeKm} km &bull; {formattedFare}) is ready on
              WhatsApp.{" "}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Open WhatsApp again &rarr;
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
