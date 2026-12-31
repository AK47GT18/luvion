"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealVariant = "rise" | "left" | "right" | "scale" | "curtain";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  rise: "",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
  curtain: "reveal-curtain",
};

export function Reveal({
  children,
  delay = 0,
  variant = "rise",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal-base ${VARIANT_CLASS[variant]} ${
        visible ? "reveal-visible" : "reveal-hidden"
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
}

export function ClipReveal({ children, className = "" }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`clip-reveal-wrap ${
        visible ? "clip-reveal-visible" : "clip-reveal-hidden"
      } ${className}`}
    >
      <div className="clip-reveal-img h-full w-full">{children}</div>
    </div>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
}

export function WordReveal({
  text,
  className = "",
  baseDelay = 40,
  stepDelay = 55,
}: WordRevealProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span
            className="word-reveal-item"
            style={
              {
                "--word-delay": `${baseDelay + idx * stepDelay}ms`,
              } as CSSProperties
            }
          >
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
