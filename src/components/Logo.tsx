import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  size?: "xs" | "sm" | "md" | "lg";
  href?: string;
  className?: string;
};

const sizes = {
  xs: { word: 18, mark: 22, tagline: 6.5 },
  sm: { word: 22, mark: 26, tagline: 7 },
  md: { word: 26, mark: 32, tagline: 8 },
  lg: { word: 34, mark: 40, tagline: 9.5 },
};

export default function Logo({
  variant = "light",
  size = "md",
  href = "/",
  className = "",
}: LogoProps) {
  const isDark = variant === "dark";
  const textColor = isDark ? "#fff7ed" : "#1f1f1f";
  const subColor = isDark ? "rgba(255,247,237,0.65)" : "#8a8a8a";
  const accent = isDark ? "#f7a1b3" : "#ec4b67";
  const petal = isDark ? "#f7a1b3" : "#f9c3cd";
  const s = sizes[size];

  return (
    <Link
      href={href}
      aria-label="Oh!mg Treats home"
      className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}
    >
      {/* Cake mark */}
      <svg
        width={s.mark}
        height={s.mark}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M7 23h26v8.5a3.5 3.5 0 0 1-3.5 3.5h-19A3.5 3.5 0 0 1 7 31.5z"
          fill={petal}
        />
        <path
          d="M7 23c0-7.2 5.8-12 13-12s13 4.8 13 12z"
          fill={accent}
        />
        <circle cx="20" cy="8.5" r="2.8" fill={accent} />
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className="flex items-baseline whitespace-nowrap"
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: 900,
            fontSize: s.word,
            letterSpacing: "-0.03em",
            color: textColor,
            lineHeight: 1,
          }}
        >
          Oh!
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-script), cursive",
              fontWeight: 700,
              fontSize: s.word * 1.15,
              color: accent,
              margin: "0 0.04em",
              lineHeight: 0.8,
            }}
          >
            mg
          </span>
          <span className="sr-only"> </span>
          Treats
        </span>
        <span
          className="uppercase whitespace-nowrap"
          style={{
            marginTop: 3,
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontWeight: 600,
            fontSize: s.tagline,
            letterSpacing: "0.28em",
            color: subColor,
          }}
        >
          Sweetness Redefined
        </span>
      </span>
    </Link>
  );
}
