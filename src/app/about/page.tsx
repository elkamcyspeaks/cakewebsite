import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";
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

const services = [
  {
    title: "Celebration Cakes",
    desc: "Bespoke celebration cakes designed around your occasion and the person at the heart of it.",
    emoji: "🎂",
  },
  {
    title: "Wedding Cakes",
    desc: "Elegant wedding cakes made with careful attention to detail and flavour.",
    emoji: "💍",
  },
  {
    title: "Dessert Experiences",
    desc: "Luxury dessert experiences that make your event even more memorable.",
    emoji: "✨",
  },
];

const teaching = [
  {
    title: "Training & Classes",
    desc: "Practical training, one-to-one classes and online courses for aspiring and established bakers.",
    emoji: "🧁",
  },
  {
    title: "Mentorship",
    desc: "Guidance and business coaching to help you build confidence and grow your baking business.",
    emoji: "🌱",
  },
  {
    title: "Oh!mg Crafts",
    desc: "Our sister brand for quality baking tools, decorating supplies and cake topper design training.",
    emoji: "🎀",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Meet Tolu"
        subtitle={`${site.founderRole} at ${site.name}`}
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
              Our story
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Behind {site.name} is Tolu
            </h2>
            <div
              className="mt-5 space-y-4 leading-relaxed"
              style={{ color: MUTED }}
            >
              <p>
                Tolu is a cake artist, baking educator and mentor with a
                passion for creativity, craftsmanship and all things cake.
              </p>
              <p>
                Based in Liverpool, {site.name} specialises in bespoke
                celebration cakes, elegant wedding cakes and luxury dessert
                experiences. What started with a love for baking has grown into
                a brand that brings together beautiful cake creations,
                memorable experiences and a passion for sharing knowledge.
              </p>
              <p>
                &ldquo;I believe a cake should be more than just something to
                serve. It should complement the occasion, reflect the
                personality behind the celebration and, of course, taste every
                bit as good as it looks.&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={eyebrow} style={{ color: ACCENT }}>
              What we make
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Cakes &amp; Sweet Experiences
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {services.map((v) => (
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
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Teaching and sister brand */}
        <section
          className="rounded-[2rem] p-7 md:p-12 border border-[#f6e4e4]"
          style={{ backgroundColor: SOFT_BG }}
        >
          <div className="max-w-2xl">
            <span className={eyebrow} style={{ color: ACCENT }}>
              Sharing the craft
            </span>
            <h2
              className="font-serif text-3xl md:text-4xl font-black leading-tight mt-3"
              style={{ color: INK }}
            >
              Teaching, mentoring and Oh!mg Crafts
            </h2>
            <p className="mt-4 leading-relaxed" style={{ color: MUTED }}>
              Beyond creating cakes, Tolu is passionate about teaching and
              helping others grow within the baking industry. Through practical
              training, one-to-one classes, online courses, digital resources
              and mentorship, she shares the skills, knowledge and experience
              that help bakers develop their craft, build confidence and grow
              successful baking businesses.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: MUTED }}>
              This passion also extends to Oh!mg Crafts, a sister brand
              dedicated to providing cake makers with quality baking tools and
              decorating supplies. Through Oh!mg Crafts, Tolu also teaches cake
              topper design and production, helping bakers develop new skills
              and explore more creative possibilities.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 mt-10">
            {teaching.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-3xl border border-[#f6e4e4] p-6"
              >
                <span
                  className="h-12 w-12 rounded-full flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  {v.emoji}
                </span>
                <h3
                  className="font-serif text-lg font-black mb-2"
                  style={{ color: INK }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing quote */}
        <section className="text-center max-w-3xl mx-auto">
          <p
            className="font-serif text-2xl md:text-3xl font-black leading-snug"
            style={{ color: INK }}
          >
            &ldquo;At {site.name}, it&apos;s more than just cakes. It&apos;s
            about creativity, connection, growth and making life&apos;s special
            moments even sweeter.&rdquo;
          </p>
          <p
            className="mt-4 text-sm font-semibold tracking-[0.2em] uppercase"
            style={{ color: ACCENT }}
          >
            {site.name} &ndash; {site.tagline}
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
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/custom-cake" className={`${primaryButton} px-7 py-3.5`}>
              Order Your Cake <span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
              style={{ borderColor: "#f2b8c0", color: ACCENT }}
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
