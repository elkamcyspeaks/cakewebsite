import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";
import {
  ACCENT,
  HERO_GRADIENT,
  ICON_BG,
  INK,
  MUTED,
  SOFT_BG,
  card,
  eyebrow,
  primaryButton,
} from "@/lib/ui";

export const metadata: Metadata = {
  title: `Wedding Cakes | ${site.name}`,
  description:
    "Bespoke wedding cakes in Liverpool by Oh!mg Treats. Elegant tiers, flavours made for your day, delivery and set-up.",
};

const features = [
  {
    emoji: "💍",
    title: "Bespoke design",
    text: "Every wedding cake is designed for you. Choose the tiers, colours, flowers and finish that suit your day.",
  },
  {
    emoji: "🍰",
    title: "Flavours you love",
    text: "Vanilla, chocolate, red velvet, lemon, strawberry, carrot or funfetti, with buttercream, cream cheese or ganache.",
  },
  {
    emoji: "📐",
    title: "The right size",
    text: "From a single cutting tier to a four-tier centrepiece. We help you pick the size that fits your guest number.",
  },
  {
    emoji: "🚚",
    title: "Delivery & set-up",
    text: "We deliver and set up your cake at your venue in Liverpool and nearby areas, so it is ready when you arrive.",
  },
];

const steps = [
  {
    title: "Share your vision",
    text: "Tell us your date, venue and guest number. Add photos or ideas that you love.",
  },
  {
    title: "Design and quote",
    text: "We suggest a design, tiers and flavours, then send a clear price for your cake.",
  },
  {
    title: "Confirm your date",
    text: "A deposit secures your date. We then plan the details with you as the day gets closer.",
  },
  {
    title: "Delivery and set-up",
    text: "We make your cake fresh, deliver it to your venue and set it up on the day.",
  },
];

const flavours = [
  "Vanilla sponge",
  "Rich chocolate",
  "Red velvet",
  "Lemon",
  "Strawberry",
  "Carrot",
  "Funfetti",
];

export default function WeddingCakesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Wedding Cakes"
        title="Wedding Cakes in Liverpool"
        subtitle="Elegant, handcrafted wedding cakes made with care for your big day."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14 md:space-y-20">
        {/* Intro */}
        <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-[2rem] overflow-hidden border border-[#f6e4e4] bg-[#fdf0f1]">
            <img
              src="/cakes/hero-cake-1.jpg"
              alt="A white textured celebration cake with gold lettering and sugar roses"
              className="w-full h-[300px] md:h-[420px] object-cover"
            />
          </div>
          <div>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Made for your day
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              A centrepiece that tastes as good as it looks
            </h2>
            <div
              className="mt-5 space-y-4 leading-relaxed"
              style={{ color: MUTED }}
            >
              <p>
                Your wedding cake should fit your day and the two of you. Tolu
                designs every cake from scratch, with careful detail and
                flavours that guests remember.
              </p>
              <p>
                From soft pastel buttercream to bold floral tiers, we plan the
                cake step by step with you. We keep the process calm and clear,
                so you can enjoy the planning.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/custom-cake" className={`${primaryButton} px-6 py-3.5`}>
                Start a wedding enquiry <span aria-hidden>→</span>
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
                style={{ borderColor: "#f2b8c0", color: ACCENT }}
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we offer
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Every detail covered
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {features.map((f) => (
              <div key={f.title} className={`${card} p-6`}>
                <span
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  {f.emoji}
                </span>
                <h3
                  className="font-serif text-xl font-black mb-2"
                  style={{ color: INK }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section
          className="rounded-[2rem] p-7 md:p-12 border border-[#f6e4e4]"
          style={{ background: HERO_GRADIENT }}
        >
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              How it works
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              From first idea to your big day
            </h2>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-3xl bg-white/80 backdrop-blur border border-white/70 p-6"
              >
                <span
                  className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold mb-4"
                  style={{ backgroundColor: ICON_BG, color: ACCENT }}
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="font-serif text-lg font-black mb-1.5"
                  style={{ color: INK }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Flavours and sizes */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className={`${card} p-7 md:p-8`}>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Flavours
            </span>
            <h2
              className="font-serif text-2xl font-black mt-2 mb-4"
              style={{ color: INK }}
            >
              Pick a flavour for each tier
            </h2>
            <div className="flex flex-wrap gap-2">
              {flavours.map((f) => (
                <span
                  key={f}
                  className="px-4 py-2 rounded-full text-sm font-medium border border-[#f6e4e4] bg-white"
                  style={{ color: INK }}
                >
                  {f}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: MUTED }}>
              Choose buttercream, cream cheese, whipped cream, ganache or
              fondant. We also offer gluten-free, dairy-free, vegan and nut-free
              recipes on request.
            </p>
          </div>
          <div
            className={`${card} p-7 md:p-8`}
            style={{ backgroundColor: SOFT_BG }}
          >
            <span className={eyebrow} style={{ color: ACCENT }}>
              Sizes &amp; pricing
            </span>
            <h2
              className="font-serif text-2xl font-black mt-2 mb-4"
              style={{ color: INK }}
            >
              Made for your guest list
            </h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: MUTED }}>
              Wedding cakes start from a simple single tier and grow to
              four-tier centrepieces that serve 150 or more guests. Every quote
              is bespoke, because the price depends on your tiers, servings,
              design and delivery.
            </p>
            <p className="text-sm leading-relaxed mb-5" style={{ color: MUTED }}>
              Prices are on request. Tell us your date and guest number and we
              will send a clear quote. Please book 4 to 6 weeks ahead.
            </p>
            <Link
              href="/custom-cake"
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
              style={{ color: ACCENT }}
            >
              Request your wedding cake quote <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2
            className="font-serif text-3xl md:text-4xl font-black leading-tight mb-4"
            style={{ color: INK }}
          >
            Let&apos;s design your wedding cake
          </h2>
          <p
            className="max-w-xl mx-auto mb-7 text-sm md:text-base"
            style={{ color: MUTED }}
          >
            Tell us about your day. We will help you plan a cake that fits your
            venue, your guests and your style.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/custom-cake" className={`${primaryButton} px-7 py-3.5`}>
              Start an enquiry <span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
              style={{ borderColor: "#f2b8c0", color: ACCENT }}
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
