import Link from "next/link";

type LogoProps = {
  variant?: "light" | "dark";
  size?: "xs" | "sm" | "md" | "lg";
  href?: string;
  className?: string;
};

const sizes = {
  xs: { word: 18, mark: 22, tagline: 7 },
  sm: { word: 22, mark: 26, tagline: 7.5 },
  md: { word: 26, mark: 32, tagline: 8.5 },
  lg: { word: 34, mark: 40, tagline: 10 },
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
      aria-label="Bloom & Crumb home"
      className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}
    >
      {/* Bloom mark */}
      <svg
        width={s.mark}
        height={s.mark}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="shrink-0"
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="20"
            cy="10.5"
            rx="6.4"
            ry="10"
            transform={`rotate(${deg} 20 20)`}
            fill={petal}
          />
        ))}
        <circle cx="20" cy="20" r="4.4" fill={accent} />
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
          Bloom
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-script), cursive",
              fontWeight: 700,
              fontSize: s.word * 1.15,
              color: accent,
              margin: "0 0.08em",
              lineHeight: 0.8,
            }}
          >
            &amp;
          </span>
          Crumb
        </span>
        <span
          className="uppercase whitespace-nowrap"
          style={{
            marginTop: 3,
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontWeight: 600,
            fontSize: s.tagline,
            letterSpacing: "0.36em",
            color: subColor,
          }}
        >
          Handcrafted cakes
        </span>
      </span>
    </Link>
  );
}
