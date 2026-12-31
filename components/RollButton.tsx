import Link from "next/link";

type RollButtonVariant = "primary" | "glass" | "dark" | "outline";

interface RollButtonProps {
  href: string;
  label: string;
  variant?: RollButtonVariant;
  external?: boolean;
  className?: string;
}

const PILL_STYLES: Record<RollButtonVariant, string> = {
  primary:
    "bg-primary text-ink border border-primary hover:bg-primary-hover font-semibold",
  glass:
    "bg-white/15 text-white border border-white/25 backdrop-blur-md hover:bg-white/25 font-medium",
  dark:
    "bg-ink text-white border border-ink hover:bg-accent hover:border-accent font-medium",
  outline:
    "bg-white text-ink border border-ink/20 hover:border-ink/40 hover:bg-soft font-medium",
};

const CIRCLE_STYLES: Record<RollButtonVariant, string> = {
  primary:
    "bg-ink text-white border border-ink group-hover/btn:bg-accent group-hover/btn:border-accent",
  glass:
    "bg-white/15 text-white border border-white/25 backdrop-blur-md group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-ink",
  dark:
    "bg-ink text-white border border-ink group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-ink",
  outline:
    "bg-soft text-ink border border-ink/15 group-hover/btn:bg-primary group-hover/btn:border-primary",
};

export function RollButton({
  href,
  label,
  variant = "primary",
  external = false,
  className = "",
}: RollButtonProps) {
  const inner = (
    <>
      <span
        className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm transition-colors duration-200 ${PILL_STYLES[variant]}`}
      >
        <span className="roll-track">
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </span>
      </span>
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${CIRCLE_STYLES[variant]}`}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="arrow-turn h-4 w-4 shrink-0"
        >
          <path d="M4.5 11.5L11.5 4.5" />
          <path d="M5.5 4.5H11.5V10.5" />
        </svg>
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`roll-group group/btn inline-flex items-center gap-1.5 ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`roll-group group/btn inline-flex items-center gap-1.5 ${className}`}
    >
      {inner}
    </Link>
  );
}
