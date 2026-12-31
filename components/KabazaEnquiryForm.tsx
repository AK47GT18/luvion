"use client";

import { useRef, useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/constants";

const BIKE_OPTIONS = [
  "1 motorcycle",
  "2–3 motorcycles",
  "4+ motorcycles",
  "Just exploring details",
];

const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,18}$/;

export function KabazaEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [bikes, setBikes] = useState(BIKE_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shaking, setShaking] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [waLink, setWaLink] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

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
    if (city.trim().length < 2) {
      nextErrors.city = "Enter your current city or area.";
      invalid.push("city");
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
      "Hello Luvion Group, I would like to enquire about Kabaza Management.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Location: ${city.trim()}`,
      `Fleet interest: ${bikes}`,
      notes.trim() ? `Questions: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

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
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Enquire about Kabaza Management"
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
              type="text"
              name="name"
              required
              autoComplete="name"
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
              type="tel"
              name="phone"
              required
              inputMode="tel"
              autoComplete="tel"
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

      {/* Row 2: Current City / Area */}
      <div className={shaking.city ? "animate-shake" : ""}>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium tracking-[0.2px] text-ink">
            Current City / Area <span aria-hidden="true">*</span>
          </span>
          <input
            type="text"
            name="city"
            required
            placeholder="Area 33, Lilongwe"
            value={city}
            aria-invalid={errors.city ? "true" : undefined}
            onChange={(e) => {
              setCity(e.target.value);
              clearError("city");
            }}
            className={inputClass}
          />
        </label>
        {errors.city && (
          <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
            {errors.city}
          </p>
        )}
      </div>

      {/* Row 3: Text & Underline Selector for Fleet Size */}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium tracking-[0.2px] text-ink">
          Number of motorcycles interested in
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          {BIKE_OPTIONS.map((option) => {
            const active = bikes === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setBikes(option)}
                className={`border-b-2 pb-1 text-left text-xs font-medium transition-all duration-200 active:scale-[0.98] sm:text-sm ${
                  active
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Questions (optional) */}
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium tracking-[0.2px] text-ink">
          Questions about the management agreement (optional)
        </span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Ask about rider onboarding, monthly payouts, or scheduling an Area 33 visit"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </label>

      {/* Bright Blue CTA */}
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
              <span>Enquiry Ready on WhatsApp</span>
            </>
          )}
          {status === "idle" && (
            <>
              <span>Enquire on WhatsApp</span>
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

        {status === "success" && waLink && (
          <p role="status" aria-live="polite" className="text-sm font-medium text-primary">
            Enquiry ready!{" "}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-ink"
            >
              Open WhatsApp (+265 888 26 15 03)
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
