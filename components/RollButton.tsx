import Link from "next/link";

interface BlueCircleActionProps {
  href: string;
  label: string;
  tone?: "dark" | "light";
  external?: boolean;
  className?: string;
}

export function BlueCircleAction({
  href,
  label,
  tone = "dark",
  external = false,
  className = "",
}: BlueCircleActionProps) {
  const isLight = tone === "light";
  const inner = (
    <span className="inline-flex items-center gap-4">
      <span
        className={`font-sans text-base font-medium tracking-tight transition-colors duration-250 ${
          isLight
            ? "text-white group-hover/action:text-sky-text"
            : "text-ink group-hover/action:text-primary"
        }`}
      >
        {label}
      </span>
      <span
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover/action:scale-110 ${
          isLight
            ? "bg-primary text-white ring-1 ring-lilac/40"
            : "bg-primary text-white"
        }`}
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
    </span>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`roll-group group/action inline-flex min-h-[44px] items-center ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`roll-group group/action inline-flex min-h-[44px] items-center ${className}`}
    >
      {inner}
    </Link>
  );
}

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
    "bg-primary text-white border border-primary hover:bg-[#5B6BC4] hover:border-[#5B6BC4] font-medium",
  glass:
    "bg-transparent text-white border border-white/45 hover:border-lilac hover:bg-white/10 font-medium",
  dark:
    "bg-ink text-white border border-ink hover:bg-primary hover:border-primary font-medium",
  outline:
    "bg-transparent text-ink border border-ink/30 hover:border-primary hover:text-primary font-medium",
  light:
    "bg-primary text-white border border-primary hover:bg-[#5B6BC4] hover:border-[#5B6BC4] font-medium",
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
      className={`inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[8px] px-6 py-2.5 text-sm transition-all duration-250 group-hover/btn:-translate-y-px ${BUTTON_STYLES[variant]}`}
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

interface EditorialLinkProps {
  href: string;
  label: string;
  tone?: "dark" | "light";
  external?: boolean;
  className?: string;
}

export function EditorialLink({
  href,
  label,
  tone = "dark",
  external = false,
  className = "",
}: EditorialLinkProps) {
  const isLight = tone === "light";
  const content = (
    <span
      className={`editorial-underline inline-flex items-center gap-2 pb-1.5 text-sm font-medium tracking-tight transition-colors duration-250 ${
        isLight
          ? "text-sky-text hover:text-white"
          : "text-ink hover:text-primary"
      }`}
    >
      <span>{label}</span>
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
        className={`roll-group inline-flex min-h-[44px] w-fit items-center ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`roll-group inline-flex min-h-[44px] w-fit items-center ${className}`}
    >
      {content}
    </Link>
  );
}
