import Link from "next/link";

interface LogoPlaceholderProps {
  tone?: "dark" | "light";
  showPlaceholderBadge?: boolean;
  asLink?: boolean;
}

export function LuvionLogoMark({
  tone = "dark",
  className = "h-12 w-auto",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const isLight = tone === "light";
  const mainColor = isLight ? "#FFFFFF" : "#003B8E";
  const wingColor = isLight ? "#5BB8F5" : "#003B8E";

  return (
    <svg
      viewBox="0 0 380 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Luvion — Move Up Now"
      className={className}
    >
      {/* Two-feather aerodynamic wing swooping from top-right of the V */}
      <path
        d="M174 52C180 34 196 24 218 20C233 17 246 11 255 3C249 18 237 28 219 32C202 35 190 42 183 52H174Z"
        fill={wingColor}
      />
      <path
        d="M188 52C195 40 209 34 226 31C236 29 245 25 251 19C246 31 235 38 220 40C207 42 198 46 194 52H188Z"
        fill={wingColor}
      />

      {/* LUVION bold geometric wordmark */}
      <text
        x="190"
        y="78"
        textAnchor="middle"
        fill={mainColor}
        fontFamily="var(--font-sora), Sora, system-ui, sans-serif"
        fontSize="52"
        fontWeight="800"
        letterSpacing="6.5"
      >
        LUVION
      </text>

      {/* Left tapered rule */}
      <path d="M22 102L88 100.7V103.3L22 102Z" fill={mainColor} />
      {/* MOVE UP NOW */}
      <text
        x="190"
        y="106.5"
        textAnchor="middle"
        fill={mainColor}
        fontFamily="var(--font-manrope), Manrope, system-ui, sans-serif"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="5"
      >
        MOVE UP NOW
      </text>
      {/* Right tapered rule */}
      <path d="M358 102L292 100.7V103.3L358 102Z" fill={mainColor} />
    </svg>
  );
}

export function LogoPlaceholder({
  tone = "dark",
  asLink = true,
}: LogoPlaceholderProps) {
  if (!asLink) {
    return <LuvionLogoMark tone={tone} className="h-12 w-auto sm:h-14" />;
  }

  return (
    <Link
      href="/"
      aria-label="Luvion Group — Move Up Now"
      className="group inline-flex items-center py-1 transition-opacity duration-200 hover:opacity-85 active:scale-[0.98]"
    >
      <LuvionLogoMark tone={tone} className="h-12 w-auto sm:h-14" />
    </Link>
  );
}
