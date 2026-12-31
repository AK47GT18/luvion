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
      nextErrors.name = "Enter your name (letters only).";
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

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
      {/* Left: Dark Blueprint Fare Estimator Panel */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink bg-grid-dark p-7 text-white sm:p-9 lg:col-span-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-white/25"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-white/25"
        />

        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Fare Estimator
          </span>
          <span className="font-mono text-xs text-white/70">
            {RIDE_PRICING.rateDisplay}
          </span>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
            Estimated Trip Fare
          </p>
          <p
            aria-live="polite"
            className="mt-1.5 font-heading text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl"
          >
            {formattedFare}
          </p>
          <p className="mt-1.5 font-mono text-xs text-primary tabular-nums">
            {safeKm} km &times; {RIDE_PRICING.rateDisplay}
          </p>
        </div>

        {/* Quick distance chips */}
        <div className="mt-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
            Quick Distance
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {QUICK_DISTANCES.map((km) => {
              const active = safeKm === km;
              return (
                <button
                  key={km}
                  type="button"
                  onClick={() => setDistanceKm(km)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary text-ink"
                      : "border border-white/20 bg-white/5 text-white hover:bg-white/15"
                  }`}
                >
                  {km} km
                </button>
              );
            })}
          </div>
        </div>

        {/* Slider & Exact KM */}
        <div className="mt-7 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-white/80">
              <label htmlFor="ride-distance-range">Slide distance</label>
              <span className="font-mono text-primary tabular-nums">{safeKm} km</span>
            </div>
            <input
              id="ride-distance-range"
              type="range"
              min={1}
              max={40}
              step={1}
              value={Math.min(40, safeKm)}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-primary"
            />
          </div>

          <div>
            <label
              htmlFor="ride-distance-input"
              className="block font-mono text-[11px] uppercase tracking-[0.12em] text-white/65"
            >
              Or enter exact km
            </label>
            <input
              id="ride-distance-input"
              type="text"
              inputMode="numeric"
              value={distanceKm === 0 ? "" : String(distanceKm)}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setDistanceKm(digits ? Math.min(200, Number(digits)) : 0);
              }}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-7 flex items-center gap-3.5 border-t border-white/10 pt-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-xs font-bold text-ink">
            V
          </span>
          <div className="text-xs">
            <p className="font-semibold text-white">
              Luvion Group &times; {RIDE_PRICING.partnerName}
            </p>
            <p className="text-white/60">
              Mobility partnership across {RIDE_PRICING.serviceArea}
            </p>
          </div>
        </div>
      </div>

      {/* Right: Unified Floating-Label Booking Form */}
      <div className="lg:col-span-7">
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          aria-label="Book an electric ride"
          className="rounded-xl border border-ink/12 bg-white p-6 sm:p-8"
        >
          <div className="mb-6 border-b border-ink/10 pb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              WhatsApp Booking
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-ink">
              Book your electric ride
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Your trip estimate ({safeKm} km &bull; {formattedFare}) is
              included automatically when WhatsApp opens.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={shaking.name ? "animate-shake" : ""}>
                <div className="floating-group">
                  <input
                    id="ride-name"
                    name="name"
                    type="text"
                    placeholder=" "
                    autoComplete="name"
                    required
                    value={name}
                    aria-invalid={errors.name ? "true" : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    className="floating-input"
                  />
                  <label htmlFor="ride-name" className="floating-label">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                </div>
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={shaking.phone ? "animate-shake" : ""}>
                <div className="floating-group">
                  <input
                    id="ride-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder=" "
                    autoComplete="tel"
                    required
                    value={phone}
                    aria-invalid={errors.phone ? "true" : undefined}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError("phone");
                    }}
                    className="floating-input"
                  />
                  <label htmlFor="ride-phone" className="floating-label">
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                </div>
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className={shaking.pickup ? "animate-shake" : ""}>
              <div className="floating-group">
                <input
                  id="ride-pickup"
                  name="pickup"
                  type="text"
                  placeholder=" "
                  required
                  value={pickup}
                  aria-invalid={errors.pickup ? "true" : undefined}
                  onChange={(e) => {
                    setPickup(e.target.value);
                    clearError("pickup");
                  }}
                  className="floating-input"
                />
                <label htmlFor="ride-pickup" className="floating-label">
                  Pickup location in Lilongwe <span aria-hidden="true">*</span>
                </label>
              </div>
              {errors.pickup && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                  {errors.pickup}
                </p>
              )}
            </div>

            <div className={shaking.dropoff ? "animate-shake" : ""}>
              <div className="floating-group">
                <input
                  id="ride-dropoff"
                  name="dropoff"
                  type="text"
                  placeholder=" "
                  required
                  value={dropoff}
                  aria-invalid={errors.dropoff ? "true" : undefined}
                  onChange={(e) => {
                    setDropoff(e.target.value);
                    clearError("dropoff");
                  }}
                  className="floating-input"
                />
                <label htmlFor="ride-dropoff" className="floating-label">
                  Drop-off destination in Lilongwe <span aria-hidden="true">*</span>
                </label>
              </div>
              {errors.dropoff && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                  {errors.dropoff}
                </p>
              )}
            </div>

            <div className={shaking.when ? "animate-shake" : ""}>
              <div className="floating-group">
                <input
                  id="ride-when"
                  name="when"
                  type="text"
                  placeholder=" "
                  required
                  value={when}
                  aria-invalid={errors.when ? "true" : undefined}
                  onChange={(e) => {
                    setWhen(e.target.value);
                    clearError("when");
                  }}
                  className="floating-input"
                />
                <label htmlFor="ride-when" className="floating-label">
                  Preferred pickup time (e.g. Now, or 2:30 PM) <span aria-hidden="true">*</span>
                </label>
              </div>
              {errors.when && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                  {errors.when}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-sm font-bold text-ink transition-all duration-200 hover:bg-primary-hover active:scale-[0.98] disabled:opacity-80"
            >
              {status === "submitting" && (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
                  />
                  <span>Preparing WhatsApp...</span>
                </>
              )}
              {status === "success" && (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13L9 17L19 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-check-draw"
                    />
                  </svg>
                  <span>WhatsApp Ready</span>
                </>
              )}
              {status === "idle" && (
                <>
                  <span>Book ride on WhatsApp</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </button>

            {status === "success" && waLink && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-primary/40 bg-ice p-3.5 text-center text-sm text-ink"
              >
                <p className="font-medium">
                  Your trip estimate ({safeKm} km &bull; {formattedFare}) is
                  pre-filled for WhatsApp.
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-bold text-accent underline underline-offset-4 hover:text-ink"
                >
                  Open WhatsApp now if it didn&apos;t launch
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
