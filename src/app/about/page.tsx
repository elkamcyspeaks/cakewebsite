import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";
import {
  ACCENT,
  CARD_BORDER,
  ICON_BG,
  INK,
  MUTED,
  eyebrow,
  primaryButton,
} from "@/lib/ui";

const values = [
  {
    title: "Our Mission",
    desc: "To turn every celebration into a sweet memory with cakes that look beautiful, taste even better and feel personal to you.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
  {
    title: "Our Vision",
    desc: "To be the cake studio Liverpool turns to for life's big moments, and to help other bakers grow with confidence along the way.",
    icon: (
      <>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: "Our Promise",
    desc: "Handmade to order with real ingredients, careful detail and a friendly chat from your first idea to collection day.",
    icon: (
      <>
        <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="About Us"
        subtitle={`Meet ${site.founder}, the cake artist behind ${site.name}.`}
        image="/cakes/hero-cake-2.jpg"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24 space-y-16 md:space-y-24">
        {/* Story with image collage */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Who we are
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Spreading the joy of cake
            </h2>
            <p className="mt-5 leading-relaxed" style={{ color: MUTED }}>
              {site.name} is a bespoke cake studio based in Liverpool, founded
              by {site.founder} &mdash; a cake artist, baking educator and
              mentor with a love for creativity and craftsmanship.
            </p>

            <div
              className="mt-6 pl-5 border-l-4"
              style={{ borderColor: ACCENT }}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 mb-2"
                fill={ACCENT}
                aria-hidden
              >
                <path d="M10 7H6a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1v1a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4v-9a1 1 0 0 0-1-1Zm11 0h-4a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1v1a2 2 0 0 1-2 2v2a4 4 0 0 0 4-4v-9a1 1 0 0 0-1-1Z" />
              </svg>
              <p
                className="font-serif text-xl md:text-2xl font-black leading-snug"
                style={{ color: INK }}
              >
                We create cakes that taste every bit as good as they look.
              </p>
            </div>

            <p className="mt-6 leading-relaxed" style={{ color: MUTED }}>
              What started as a love for baking has grown into a brand that
              brings together celebration cakes, elegant wedding cakes and
              luxury dessert experiences &mdash; plus a passion for sharing
              that knowledge with other bakers.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span
                aria-hidden
                className="h-14 w-14 shrink-0 rounded-full flex items-center justify-center font-serif text-xl font-bold border-2"
                style={{
                  backgroundColor: "#fdf0f1",
                  borderColor: CARD_BORDER,
                  color: ACCENT,
                }}
              >
                T
              </span>
              <span>
                <span
                  className="block font-semibold"
                  style={{ color: INK }}
                >
                  {site.founder}
                </span>
                <span className="block text-sm" style={{ color: MUTED }}>
                  {site.founderRole}, {site.name}
                </span>
              </span>
            </div>
          </div>

          {/* Image collage with round badge */}
          <div className="relative grid grid-cols-2 gap-4 md:gap-5">
            <div
              className="rounded-[1.75rem] overflow-hidden border"
              style={{ borderColor: CARD_BORDER }}
            >
              <img
                src="/cakes/hero-cake-2.jpg"
                alt="A pastel celebration cake covered with pink, purple and peach flowers"
                className="w-full h-[300px] md:h-[460px] object-cover"
              />
            </div>
            <div
              className="rounded-[1.75rem] overflow-hidden border"
              style={{ borderColor: CARD_BORDER }}
            >
              <img
                src="/cakes/yellow-two-tier.jpg"
                alt="A yellow two-tier cake with colourful sugar flowers"
                className="w-full h-[300px] md:h-[460px] object-cover"
              />
            </div>

            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              aria-hidden
            >
              <svg
                viewBox="0 0 140 140"
                className="w-28 h-28 md:w-40 md:h-40 drop-shadow-[0_10px_25px_rgba(236,75,103,0.35)]"
              >
                <defs>
                  <path
                    id="badge-circle"
                    d="M70,70 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
                  />
                </defs>
                <circle cx="70" cy="70" r="66" fill={ACCENT} />
                <circle
                  cx="70"
                  cy="70"
                  r="61"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <text
                  fill="#ffffff"
                  fontSize="10.2"
                  fontWeight="700"
                  letterSpacing="1.8"
                >
                  <textPath
                    href="#badge-circle"
                    startOffset="4"
                  >
                    OH!MG TREATS • SWEETNESS REDEFINED •
                  </textPath>
                </text>
                <text
                  x="70"
                  y="80"
                  textAnchor="middle"
                  fontSize="30"
                >
                  🧁
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* Mission, vision and promise cards */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-12">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we stand for
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Baked with purpose
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const featured = i === 2;
              return (
                <div
                  key={v.title}
                  className="rounded-[1.75rem] p-8 border transition-transform duration-300 hover:-translate-y-1"
                  style={
                    featured
                      ? {
                          background: `linear-gradient(160deg, ${ACCENT} 0%, #d63a55 100%)`,
                          borderColor: ACCENT,
                          color: "#ffffff",
                          boxShadow: "0 14px 35px rgba(236,75,103,0.28)",
                        }
                      : {
                          backgroundColor: "#ffffff",
                          borderColor: CARD_BORDER,
                          boxShadow: "0 2px 18px rgba(236,75,103,0.05)",
                        }
                  }
                >
                  <span
                    className="h-14 w-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{
                      backgroundColor: featured
                        ? "rgba(255,255,255,0.18)"
                        : ICON_BG,
                      color: featured ? "#ffffff" : ACCENT,
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {v.icon}
                    </svg>
                  </span>
                  <h3
                    className="font-serif text-2xl font-black mb-3"
                    style={{ color: featured ? "#ffffff" : INK }}
                  >
                    {v.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: featured ? "rgba(255,255,255,0.92)" : MUTED,
                    }}
                  >
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA banner */}
        <section className="relative rounded-[2rem] overflow-hidden">
          <img
            src="/cakes/hero-cake-1.jpg"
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
          <div className="relative px-6 py-14 md:py-20 text-center">
            <span
              className={`${eyebrow}`}
              style={{ color: "#ffd9de" }}
            >
              Let&apos;s celebrate
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3 text-white max-w-2xl mx-auto">
              We help you make every celebration sweeter
            </h2>
            <p className="mt-4 max-w-xl mx-auto leading-relaxed text-white/85">
              From a birthday surprise to a wedding centrepiece, tell us your
              idea and we will bake it to life.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/custom-cake" className={`${primaryButton} px-7 py-3.5`}>
                Order Your Cake <span aria-hidden>→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border border-white/60 text-white bg-white/10 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
