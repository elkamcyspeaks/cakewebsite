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
  card,
  eyebrow,
  primaryButton,
} from "@/lib/ui";

export const metadata: Metadata = {
  title: `Dessert Catering | ${site.name}`,
  description:
    "Luxury dessert catering in Liverpool by Oh!mg Treats. Dessert tables, mini desserts, cupcakes and sweet packages for weddings, parties and events.",
};

const offerings = [
  {
    emoji: "🍮",
    title: "Dessert tables",
    text: "A styled table of sweet treats for your event, with a mix of cakes, mini desserts and bite-size pieces.",
    tint: "linear-gradient(135deg, #fff5f6 0%, #fde3e7 100%)",
  },
  {
    emoji: "🧁",
    title: "Cupcakes & mini treats",
    text: "Cupcakes, cake pops, brownie bites and mini tarts in flavours and colours that match your theme.",
    tint: "linear-gradient(135deg, #fdf8f5 0%, #f7e9dc 100%)",
  },
  {
    emoji: "🎂",
    title: "Cake & dessert packages",
    text: "Pair a celebration cake with a dessert spread. One order, one team, one less thing to plan.",
    tint: "linear-gradient(135deg, #fff5f6 0%, #fbdde3 100%)",
  },
  {
    emoji: "🎀",
    title: "Events & corporate",
    text: "Sweet boxes, office treats and branded desserts for launches, meetings and team days.",
    tint: "linear-gradient(135deg, #fdf8f5 0%, #f3e6ea 100%)",
  },
];

const occasions = [
  { emoji: "💍", label: "Weddings" },
  { emoji: "🎉", label: "Birthdays" },
  { emoji: "💕", label: "Anniversaries" },
  { emoji: "👶", label: "Baby showers" },
  { emoji: "🏢", label: "Corporate events" },
  { emoji: "🥂", label: "Engagement parties" },
];

const steps = [
  {
    title: "Tell us about your event",
    text: "Share your date, venue, guest number and the style of your event.",
  },
  {
    title: "Get a menu and quote",
    text: "We suggest a dessert menu and send a clear price for each item.",
  },
  {
    title: "Confirm and relax",
    text: "A deposit secures your date. We plan the details and timing with you.",
  },
  {
    title: "We deliver and set up",
    text: "We bring your desserts to your venue and set them up, ready to serve.",
  },
];

export default function DessertCateringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dessert Experiences"
        title="Dessert Catering"
        subtitle="Luxury dessert tables and sweet treats for weddings, parties and events in Liverpool."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14 md:space-y-20">
        {/* Intro */}
        <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1">
            <span className={eyebrow} style={{ color: ACCENT }}>
              Sweet moments, served
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Make your event even sweeter
            </h2>
            <div
              className="mt-5 space-y-4 leading-relaxed"
              style={{ color: MUTED }}
            >
              <p>
                A great dessert table gives your guests something to talk about.
                We plan, bake and style a spread that fits your theme, colours
                and guest number.
              </p>
              <p>
                From a small birthday spread to a full wedding dessert table, we
                help you choose a mix of treats and take care of the details on
                the day.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/custom-cake" className={`${primaryButton} px-6 py-3.5`}>
                Plan your desserts <span aria-hidden>→</span>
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
          <div className="order-1 md:order-2 rounded-[2rem] overflow-hidden border border-[#f6e4e4] bg-[#fdf0f1]">
            <img
              src="/cakes/hero-cake-3.jpg"
              alt="A tall celebration cake with strawberries and pink flowers"
              className="w-full h-[300px] md:h-[420px] object-cover"
            />
          </div>
        </section>

        {/* Offerings */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we offer
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Desserts for every kind of event
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {offerings.map((o) => (
              <div
                key={o.title}
                className={`${card} p-6`}
                style={{ background: o.tint }}
              >
                <span
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl mb-4 bg-white shadow-[0_4px_14px_rgba(236,75,103,0.10)]"
                  aria-hidden
                >
                  {o.emoji}
                </span>
                <h3
                  className="font-serif text-xl font-black mb-2"
                  style={{ color: INK }}
                >
                  {o.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {o.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Occasions */}
        <section className={`${card} p-7 md:p-10`}>
          <div className="text-center max-w-xl mx-auto mb-7">
            <span className={eyebrow} style={{ color: ACCENT }}>
              Perfect for
            </span>
            <h2
              className="font-serif text-3xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Every celebration worth sharing
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {occasions.map((o) => (
              <span
                key={o.label}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#f6e4e4] bg-white text-sm font-medium"
                style={{ color: INK }}
              >
                <span aria-hidden>{o.emoji}</span>
                {o.label}
              </span>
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
              From idea to dessert table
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
          <p
            className="text-center text-sm mt-8 max-w-xl mx-auto"
            style={{ color: MUTED }}
          >
            Prices depend on your menu, guest number and location. Please give
            us at least 2 to 4 weeks for dessert orders, and more for large
            events.
          </p>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2
            className="font-serif text-3xl md:text-4xl font-black leading-tight mb-4"
            style={{ color: INK }}
          >
            Let&apos;s plan your dessert table
          </h2>
          <p
            className="max-w-xl mx-auto mb-7 text-sm md:text-base"
            style={{ color: MUTED }}
          >
            Tell us about your event and we will build a menu that fits your
            guests, your theme and your budget.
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
