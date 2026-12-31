import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  ACCENT,
  ICON_BG,
  INK,
  MUTED,
  SOFT_BG,
  card,
  eyebrow,
  primaryButton,
} from "@/lib/ui";

const values = [
  {
    title: "Quality First",
    desc: "We use premium ingredients and never cut corners on flavour or freshness.",
    emoji: "✨",
  },
  {
    title: "Made with Love",
    desc: "Every cake is handcrafted with attention to detail and genuine care.",
    emoji: "❤️",
  },
  {
    title: "Customer First",
    desc: "Your satisfaction is our priority. We work with you to get every detail right.",
    emoji: "🤝",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Meet the Baker Behind Bloom & Crumb"
        subtitle="Passion, craft, and a love for making people smile."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-16 md:space-y-24">
        {/* Story */}
        <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-[2rem] overflow-hidden border border-[#f6e4e4] bg-[#fdf0f1]">
            <img
              src="/cakes/hero-cake-2.jpg"
              alt="A soft pink buttercream cake topped with rose petals"
              className="w-full h-[320px] md:h-[440px] object-cover"
            />
          </div>
          <div>
            <span className={eyebrow} style={{ color: ACCENT }}>
              How it started
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Our Story
            </h2>
            <div
              className="mt-5 space-y-4 leading-relaxed"
              style={{ color: MUTED }}
            >
              <p>
                Bloom &amp; Crumb started in a small home kitchen with a simple
                dream: to create cakes that bring joy to every celebration.
                What began as baking for family and friends quickly grew into a
                passion-driven business.
              </p>
              <p>
                Every cake is handcrafted with care, using only the finest
                ingredients. From delicate buttercream rosettes to sculptural
                fondant designs, each creation is made to be as beautiful as it
                is delicious.
              </p>
              <p>
                We believe that every celebration deserves something special,
                and we are honoured to be part of your most important moments.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we believe
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              What We Stand For
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className={`${card} p-7 text-center`}>
                <span
                  className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-4"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  {v.emoji}
                </span>
                <h3
                  className="font-serif text-xl font-black mb-2"
                  style={{ color: INK }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: MUTED }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hygiene */}
        <section
          className={`${card} p-8 md:p-10 text-center`}
          style={{ backgroundColor: SOFT_BG }}
        >
          <span
            className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-4"
            style={{ backgroundColor: ICON_BG }}
            aria-hidden
          >
            🏆
          </span>
          <span className={eyebrow} style={{ color: ACCENT }}>
            Food hygiene
          </span>
          <h2
            className="font-serif text-2xl md:text-3xl font-black mt-3 mb-3"
            style={{ color: INK }}
          >
            5-Star Food Hygiene Rating
          </h2>
          <p
            className="text-sm leading-relaxed max-w-md mx-auto"
            style={{ color: MUTED }}
          >
            Our home-based bakery proudly holds a 5-star food hygiene rating
            from the Food Standards Agency. Your safety and satisfaction are
            our top priorities.
          </p>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2
            className="font-serif text-3xl md:text-4xl font-black leading-tight mb-6"
            style={{ color: INK }}
          >
            Let&apos;s create something beautiful together
          </h2>
          <Link href="/custom-cake" className={`${primaryButton} px-7 py-3.5`}>
            Start Your Custom Cake <span aria-hidden>→</span>
          </Link>
        </section>
      </div>
    </>
  );
}
