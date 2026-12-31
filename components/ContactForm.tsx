"use client";

import { useRef, useState, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/constants";

const INQUIRY_TYPES = [
  "Buy Electric Motorcycle (MK4,500,000)",
  "Kabaza Management",
  "Book a Ride (MK1,000/km)",
  "Book a Viewing at Area 33",
];

const TIMELINES = [
  "Ready this week",
  "Within 30 days",
  "Just exploring",
];

const BIKE_COUNTS = [
  "1 Bike (MK4,500,000)",
  "2–3 Bikes",
  "4+ Fleet Bikes",
  "City Ride Only",
];

const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,18}$/;
const MESSAGE_MAX = 300;

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [bikeCount, setBikeCount] = useState(BIKE_COUNTS[0]);
  const [message, setMessage] = useState("");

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

    if (!NAME_REGEX.test(fullName.trim())) {
      nextErrors.fullName = "Enter your full name (letters only).";
      invalid.push("fullName");
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
      invalid.push("email");
    }
    if (!PHONE_REGEX.test(phone.trim()) || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Enter a valid phone or WhatsApp number.";
      invalid.push("phone");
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
    const text = [
      "Hello Luvion Group,",
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      city.trim() ? `City / Area: ${city.trim()}` : "",
      `Inquiry Type: ${inquiryType}`,
      `Timeline: ${timeline}`,
      `Number of Bikes: ${bikeCount}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(text);
    setWaLink(url);

    setTimeout(() => {
      setStatus("success");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 400);
  };

  const inputClass =
    "underline-input w-full bg-transparent border-0 border-b border-[#BDC8D1] px-0 py-2.5 text-[15px] leading-[24px] text-ink placeholder:text-[#3E484F]/70 transition-colors focus:border-primary aria-[invalid=true]:border-[#BA1A1A]";

  const selectClass =
    "underline-input w-full cursor-pointer appearance-none bg-transparent border-0 border-b border-[#BDC8D1] px-0 py-2.5 pr-6 text-[15px] leading-[24px] text-ink transition-colors focus:border-primary";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact Luvion Group"
      className="flex flex-col gap-8"
    >
      {/* Row 1: Full Name | Email address */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div className={shaking.fullName ? "animate-shake" : ""}>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Full Name
            </span>
            <input
              type="text"
              name="fullName"
              required
              autoComplete="name"
              placeholder="Chisomo Banda"
              value={fullName}
              aria-invalid={errors.fullName ? "true" : undefined}
              onChange={(e) => {
                setFullName(e.target.value);
                clearError("fullName");
              }}
              className={inputClass}
            />
          </label>
          {errors.fullName && (
            <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className={shaking.email ? "animate-shake" : ""}>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Email address
            </span>
            <input
              type="email"
              name="email"
              required
              inputMode="email"
              autoComplete="email"
              placeholder="chisomo@example.com"
              value={email}
              aria-invalid={errors.email ? "true" : undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
              className={inputClass}
            />
          </label>
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-[#BA1A1A]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: City / Area | Inquiry Type */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Area / City
            </span>
            <input
              type="text"
              name="city"
              placeholder="Area 33, Lilongwe"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Inquiry Type
            </span>
            <div className="relative">
              <select
                name="inquiryType"
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className={selectClass}
              >
                {INQUIRY_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#3E484F]"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </label>
        </div>
      </div>

      {/* Row 3: Phone / WhatsApp | Timeline | Number of Bikes */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className={shaking.phone ? "animate-shake" : ""}>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Phone / WhatsApp
            </span>
            <input
              type="tel"
              name="phone"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="+265 888 00 00 00"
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

        <div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Timeline
            </span>
            <div className="relative">
              <select
                name="timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={selectClass}
              >
                {TIMELINES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#3E484F]"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </label>
        </div>

        <div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2px] text-ink">
              Number of Bikes
            </span>
            <div className="relative">
              <select
                name="bikeCount"
                value={bikeCount}
                onChange={(e) => setBikeCount(e.target.value)}
                className={selectClass}
              >
                {BIKE_COUNTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#3E484F]"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </label>
        </div>
      </div>

      {/* Text-and-Underline Inquiry Type Selector */}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium tracking-[0.2px] text-ink">
          Inquiry Topic
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          {INQUIRY_TYPES.map((item) => {
            const active = inquiryType === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setInquiryType(item)}
                className={`border-b-2 pb-1 text-left text-xs font-medium transition-all duration-200 active:scale-[0.98] sm:text-sm ${
                  active
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Message */}
      <label className="flex flex-col gap-1">
        <span className="flex items-center justify-between text-xs font-medium tracking-[0.2px] text-ink">
          <span>Message</span>
          <span className="font-mono text-[11px] text-[#3E484F]">
            {message.length} / {MESSAGE_MAX}
          </span>
        </span>
        <textarea
          name="message"
          rows={3}
          maxLength={MESSAGE_MAX}
          placeholder="Tell us about your commute, Kabaza goals, or ride request"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </label>

      {/* Bright Blue CTA matching the rest of the site */}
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
              <span>Inquiry Ready on WhatsApp</span>
            </>
          )}
          {status === "idle" && (
            <>
              <span>Send Inquiry</span>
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
          <p role="status" aria-live="polite" className="text-sm font-medium text-accent">
            Inquiry ready!{" "}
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
