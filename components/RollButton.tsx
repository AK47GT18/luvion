import Link from "next/link";

type RollButtonVariant = "primary" | "glass" | "dark" | "outline" | "light";

interface RollButtonProps {
  href: string;
  label: string;
  variant?: RollButtonVariant;
  external?: boolean;
  className?: string;
}

const BUTTON_STYLES: Record<RollButtonVariant, string> = {
  primary:
    "bg-primary text-white border border-primary hover:bg-primary-hover font-medium",
  glass:
    "bg-white/15 text-white border border-lilac/40 backdrop-blur-md hover:bg-white/25 font-medium",
  dark:
    "bg-ink text-white border border-ink hover:bg-primary hover:border-primary font-medium",
  outline:
    "bg-white text-ink border border-ink/20 hover:border-ink/50 hover:bg-soft font-medium",
  light:
    "bg-white text-ink border border-white hover:bg-soft font-semibold",
};

export function RollButton({
  href,
  label,
  variant = "primary",
  external = false,
  className = "",
}: RollButtonProps) {
  const inner = (
    <span
      className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[8px] px-5 py-2.5 text-sm transition-all duration-200 group-hover/btn:-translate-y-px ${BUTTON_STYLES[variant]}`}
    >
      <span className="roll-track">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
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
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`roll-group group/btn inline-flex items-center ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`roll-group group/btn inline-flex items-center ${className}`}
    >
      {inner}
    </Link>
  );
}
