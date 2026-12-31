import Image from "next/image";
import type { ReactNode } from "react";

type PlaceholderVariant =
  | "hero"
  | "motorcycle"
  | "kit"
  | "kabaza"
  | "ride"
  | "location";

interface PhotoPlaceholderProps {
  label: string;
  caption?: string;
  src?: string;
  priority?: boolean;
  sizes?: string;
  fit?: "cover" | "contain";
  aspectClass?: string;
  variant?: PlaceholderVariant;
  zoomOnHover?: boolean;
  heroZoom?: boolean;
  className?: string;
  children?: ReactNode;
}

const VARIANT_STYLES: Record<
  PlaceholderVariant,
  { bg: string; gridColor: string; accentColor: string }
> = {
  hero: {
    bg: "from-[#151312] via-[#4B5AB2] to-[#3D4B9B]",
    gridColor: "rgba(255,255,255,0.08)",
    accentColor: "#A2A8D6",
  },
  motorcycle: {
    bg: "from-[#EAEDF8] via-[#DCE1F4] to-[#C8D0EE]",
    gridColor: "rgba(75,90,178,0.08)",
    accentColor: "#4B5AB2",
  },
  kit: {
    bg: "from-[#FFFFFF] via-[#EAEDF8] to-[#DCE1F4]",
    gridColor: "rgba(75,90,178,0.07)",
    accentColor: "#4B5AB2",
  },
  kabaza: {
    bg: "from-[#4B5AB2] via-[#3D4B9B] to-[#2F3B82]",
    gridColor: "rgba(255,255,255,0.09)",
    accentColor: "#A2A8D6",
  },
  ride: {
    bg: "from-[#EAEDF8] via-[#D7DCFA] to-[#A2A8D6]",
    gridColor: "rgba(21,19,18,0.07)",
    accentColor: "#4B5AB2",
  },
  location: {
    bg: "from-[#EAEDF8] via-[#DCE1F4] to-[#C8D0EE]",
    gridColor: "rgba(75,90,178,0.08)",
    accentColor: "#4B5AB2",
  },
};

export function PhotoPlaceholder({
  label,
  caption,
  src,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "cover",
  aspectClass = "aspect-[16/10]",
  variant = "motorcycle",
  zoomOnHover = false,
  heroZoom = false,
  className = "",
  children,
}: PhotoPlaceholderProps) {
  const style = VARIANT_STYLES[variant];
  const isDark = variant === "hero" || variant === "kabaza";

  if (src) {
    const isAbsolute = aspectClass.includes("absolute") || className.includes("absolute");
    return (
      <div
        className={`${isAbsolute ? "" : "relative"} overflow-hidden ${
          fit === "contain" ? "bg-soft" : "bg-transparent"
        } ${aspectClass} ${className}`}
      >
        <div
          className={`absolute inset-0 ${
            heroZoom ? "animate-hero-zoom" : ""
          } ${
            zoomOnHover
              ? "editorial-card-photo group-hover:scale-[1.05]"
              : ""
          }`}
        >
          <Image
            src={src}
            alt={label}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes={sizes}
            className={
              fit === "contain"
                ? "object-contain object-center p-4 sm:p-6"
                : "object-cover object-center"
            }
          />
        </div>
        {children}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`relative overflow-hidden rounded-xl ${aspectClass} ${className}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${style.bg} ${
          heroZoom ? "animate-hero-zoom" : ""
        } ${
          zoomOnHover
            ? "transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            : ""
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, ${style.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${style.gridColor} 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {!children && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <span
            className={`w-fit rounded-sm px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isDark
                ? "border border-white/20 bg-white/10 text-white"
                : "border border-ink/15 bg-white/90 text-ink"
            }`}
          >
            Photo Placeholder
          </span>
          <div>
            <p
              className={`font-heading text-sm font-semibold ${
                isDark ? "text-white" : "text-ink"
              }`}
            >
              {label}
            </p>
            {caption && (
              <p
                className={`mt-1 text-xs ${
                  isDark ? "text-white/75" : "text-ink-muted"
                }`}
              >
                {caption}
              </p>
            )}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}
