"use client";

import { useState, useRef, type FormEvent } from "react";
import { buildWhatsAppUrl } from "@/lib/constants";

export interface FormFieldConfig {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "textarea" | "select";
  required?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  options?: string[];
  helperText?: string;
}

interface WhatsAppFormProps {
  formId: string;
  heading: string;
  subheading?: string;
  fields: FormFieldConfig[];
  submitLabel: string;
  buildMessage: (values: Record<string, string>) => string;
  initialValues?: Record<string, string>;
}

export function WhatsAppForm({
  formId,
  heading,
  subheading,
  fields,
  submitLabel,
  buildMessage,
  initialValues = {},
}: WhatsAppFormProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const start: Record<string, string> = {};
    for (const f of fields) {
      start[f.name] = initialValues[f.name] ?? "";
    }
    return start;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shaking, setShaking] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [waLink, setWaLink] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (field: FormFieldConfig, value: string): string => {
    const trimmed = value.trim();
    if (field.required && !trimmed) {
      return `Please enter ${field.label.toLowerCase()}.`;
    }
    if (field.type === "tel" && trimmed && trimmed.replace(/\D/g, "").length < 7) {
      return "Please enter a valid phone or WhatsApp number.";
    }
    if (field.type === "email" && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleChange = (name: string, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === "success") {
      setStatus("idle");
    }
  };

  const handleBlur = (field: FormFieldConfig) => {
    const val = values[field.name] ?? "";
    if (!val && !errors[field.name]) return;
    const err = validateField(field, val);
    if (err) {
      setErrors((prev) => ({ ...prev, [field.name]: err }));
    }
  };

  const triggerShake = (fieldNames: string[]) => {
    setShaking({});
    requestAnimationFrame(() => {
      const nextShake: Record<string, boolean> = {};
      for (const name of fieldNames) {
        nextShake[name] = true;
      }
      setShaking(nextShake);
      setTimeout(() => setShaking({}), 300);
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};
    const invalidNames: string[] = [];

    for (const field of fields) {
      const err = validateField(field, values[field.name] ?? "");
      if (err) {
        nextErrors[field.name] = err;
        invalidNames.push(field.name);
      }
    }

    if (invalidNames.length > 0) {
      setErrors(nextErrors);
      triggerShake(invalidNames);
      const firstInvalid = formRef.current?.querySelector<HTMLElement>(
        `[name="${invalidNames[0]}"]`
      );
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    const message = buildMessage(values);
    const url = buildWhatsAppUrl(message);
    setWaLink(url);

    setTimeout(() => {
      setStatus("success");
      window.open(url, "_blank", "noopener,noreferrer");
    }, 400);
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-heading`}
      className="rounded-xl border border-ink/12 bg-white p-6 sm:p-8"
    >
      <div className="mb-6 border-b border-ink/10 pb-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          WhatsApp Enquiry
        </span>
        <h3
          id={`${formId}-heading`}
          className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-ink"
        >
          {heading}
        </h3>
        {subheading && (
          <p className="mt-1.5 text-sm text-ink-muted">{subheading}</p>
        )}
      </div>

      <div className="space-y-4">
        {fields.map((field) => {
          const inputId = `${formId}-${field.name}`;
          const errorId = `${inputId}-error`;
          const error = errors[field.name];
          const isShaking = shaking[field.name];
          const val = values[field.name] ?? "";

          if (field.type === "select" && field.options) {
            return (
              <div key={field.name} className={isShaking ? "animate-shake" : ""}>
                <label
                  htmlFor={inputId}
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  {field.label}
                  {field.required && <span aria-hidden="true"> *</span>}
                </label>
                <div className="relative">
                  <select
                    id={inputId}
                    name={field.name}
                    required={field.required}
                    value={val}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? errorId : undefined}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    onBlur={() => handleBlur(field)}
                    className="w-full min-h-[52px] cursor-pointer appearance-none rounded-xl border border-[#cbd5e1] bg-white px-4 pr-10 text-sm font-medium text-ink transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-[#b91c1c]"
                  >
                    <option value="">Select an option</option>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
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
                {error && (
                  <p
                    id={errorId}
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#b91c1c]"
                  >
                    {error}
                  </p>
                )}
              </div>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.name} className={isShaking ? "animate-shake" : ""}>
                <div className="floating-group">
                  <textarea
                    id={inputId}
                    name={field.name}
                    rows={3}
                    placeholder=" "
                    required={field.required}
                    value={val}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? errorId : undefined}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    onBlur={() => handleBlur(field)}
                    className="floating-input min-h-[104px] resize-y"
                  />
                  <label htmlFor={inputId} className="floating-label">
                    {field.label}
                    {field.required && <span aria-hidden="true"> *</span>}
                  </label>
                </div>
                {error && (
                  <p
                    id={errorId}
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#b91c1c]"
                  >
                    {error}
                  </p>
                )}
              </div>
            );
          }

          return (
            <div key={field.name} className={isShaking ? "animate-shake" : ""}>
              <div className="floating-group">
                <input
                  id={inputId}
                  name={field.name}
                  type={field.type ?? "text"}
                  placeholder=" "
                  required={field.required}
                  autoComplete={field.autoComplete}
                  inputMode={field.inputMode}
                  value={val}
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? errorId : undefined}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onBlur={() => handleBlur(field)}
                  className="floating-input"
                />
                <label htmlFor={inputId} className="floating-label">
                  {field.label}
                  {field.required && <span aria-hidden="true"> *</span>}
                </label>
              </div>
              {field.helperText && !error && (
                <p className="mt-1 text-xs text-ink-muted">{field.helperText}</p>
              )}
              {error && (
                <p
                  id={errorId}
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[#b91c1c]"
                >
                  {error}
                </p>
              )}
            </div>
          );
        })}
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
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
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
              <span>{submitLabel}</span>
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
              Your message is pre-filled for WhatsApp.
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
  );
}
