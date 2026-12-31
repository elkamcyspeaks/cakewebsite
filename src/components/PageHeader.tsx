import { ACCENT, HERO_GRADIENT, MUTED, eyebrow } from "@/lib/ui";

export default function PageHeader({
  eyebrow: kicker,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="py-14 md:py-20" style={{ background: HERO_GRADIENT }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className={eyebrow} style={{ color: ACCENT }}>
          {kicker}
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-black leading-tight mt-3 text-[#1f1f1f]">
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-3 max-w-xl mx-auto leading-relaxed"
            style={{ color: MUTED }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
