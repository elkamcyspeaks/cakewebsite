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
  title: `Classes & Courses | ${site.name}`,
  description:
    "Cake decorating classes, one-to-one training, online courses and mentoring with Tolu at Oh!mg Treats in Liverpool.",
};

const courses = [
  {
    emoji: "🧁",
    title: "One-to-one classes",
    text: "Learn in a small, focused session. Choose the skills you want to build, from buttercream to flowers and finishes.",
  },
  {
    emoji: "🎂",
    title: "Practical training",
    text: "Hands-on days for aspiring and working bakers who want to improve their cakes, speed and finish.",
  },
  {
    emoji: "💻",
    title: "Online courses",
    text: "Learn from home with step-by-step lessons, videos and resources that you can follow at your own pace.",
  },
  {
    emoji: "🌱",
    title: "Mentorship & coaching",
    text: "Guidance for your baking business: pricing, planning, confidence and growth.",
  },
  {
    emoji: "🎀",
    title: "Cake topper design",
    text: "Learn to design and make cake toppers through Oh!mg Crafts, our sister brand.",
  },
  {
    emoji: "📚",
    title: "Digital resources",
    text: "Templates, guides and downloadable tools to help you plan, price and make better cakes.",
  },
];

const steps = [
  {
    title: "Tell us your goal",
    text: "Share your skill level and what you want to learn or improve.",
  },
  {
    title: "Pick your format",
    text: "We help you choose a class, course or mentoring plan that fits you.",
  },
  {
    title: "Book your place",
    text: "We confirm your date and send the details. Payment confirms your place.",
  },
  {
    title: "Learn and grow",
    text: "Come to your class or log in online, then keep in touch as you practise.",
  },
];

export default function ClassesCoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Learn with Tolu"
        title="Classes & Courses"
        subtitle="Practical training, one-to-one classes and online courses for bakers who want to grow."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14 md:space-y-20">
        {/* Intro */}
        <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-[2rem] overflow-hidden border border-[#f6e4e4] bg-[#fdf0f1]">
            <img
              src="/cakes/hero-cake-2.jpg"
              alt="A soft pink buttercream cake topped with rose petals"
              className="w-full h-[300px] md:h-[420px] object-cover"
            />
          </div>
          <div>
            <span className={eyebrow} style={{ color: ACCENT }}>
              Sharing the craft
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Learn the skills behind beautiful cakes
            </h2>
            <div
              className="mt-5 space-y-4 leading-relaxed"
              style={{ color: MUTED }}
            >
              <p>
                Tolu is a cake artist, instructor and mentor. Beyond making
                cakes, she loves to teach and help others grow in the baking
                industry.
              </p>
              <p>
                Through practical training, one-to-one classes, online courses
                and mentorship, she shares the skills and experience that help
                bakers build confidence and grow their businesses.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className={`${primaryButton} px-6 py-3.5`}>
                Ask about classes <span aria-hidden>→</span>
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

        {/* Offerings */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we teach
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Ways to learn with us
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {courses.map((c) => (
              <div key={c.title} className={`${card} p-6`}>
                <span
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  {c.emoji}
                </span>
                <h3
                  className="font-serif text-xl font-black mb-2"
                  style={{ color: INK }}
                >
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {c.text}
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
              Start learning in four steps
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

        {/* Oh!mg Crafts */}
        <section
          className={`${card} p-7 md:p-10`}
          style={{ backgroundColor: SOFT_BG }}
        >
          <div className="max-w-2xl">
            <span className={eyebrow} style={{ color: ACCENT }}>
              Sister brand
            </span>
            <h2
              className="font-serif text-2xl md:text-3xl font-black leading-tight mt-2 mb-3"
              style={{ color: INK }}
            >
              Oh!mg Crafts
            </h2>
            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: MUTED }}>
              Oh!mg Crafts is our sister brand for quality baking tools and
              decorating supplies. Through Oh!mg Crafts, Tolu also teaches cake
              topper design and production, so you can add new skills to your
              cakes and explore more creative ideas.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2
            className="font-serif text-3xl md:text-4xl font-black leading-tight mb-4"
            style={{ color: INK }}
          >
            Ready to build your cake skills?
          </h2>
          <p
            className="max-w-xl mx-auto mb-7 text-sm md:text-base"
            style={{ color: MUTED }}
          >
            Tell us what you want to learn. We will help you find the right
            class, course or mentoring plan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className={`${primaryButton} px-7 py-3.5`}>
              Contact us <span aria-hidden>→</span>
            </Link>
            <Link
              href="/faqs"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
              style={{ borderColor: "#f2b8c0", color: ACCENT }}
            >
              Read the FAQs
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
