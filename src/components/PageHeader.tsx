import { eyebrow } from "@/lib/ui";

export default function PageHeader({
  eyebrow: kicker,
  title,
  subtitle,
  image = "/cakes/yellow-two-tier.jpg",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(31,31,31,0.84) 0%, rgba(150,45,65,0.78) 55%, rgba(236,75,103,0.6) 100%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        <span className={`${eyebrow}`} style={{ color: "#ffd9de" }}>
          {kicker}
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-black leading-tight mt-3 text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-xl mx-auto leading-relaxed text-white/85">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
