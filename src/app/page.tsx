import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";
import { products } from "@/lib/products";

const featured = products.slice(0, 4);

const heroSlides = [
  {
    src: "/cakes/hero-cake-1.jpg",
    alt: "A white textured celebration cake with gold lettering and sugar roses",
  },
  {
    src: "/cakes/hero-cake-2.jpg",
    alt: "A pastel celebration cake covered with pink, purple and peach flowers",
  },
  {
    src: "/cakes/hero-cake-3.jpg",
    alt: "A yellow two-tier cake with colourful sugar flowers",
  },
];

const occasions = [
  {
    name: "Birthday",
    emoji: "🎂",
    desc: "Make their day extra special",
    tint: "linear-gradient(135deg, #fff5f6 0%, #fde3e7 100%)",
  },
  {
    name: "Wedding",
    emoji: "💍",
    desc: "Elegant cakes for your big day",
    tint: "linear-gradient(135deg, #fdf8f5 0%, #f7e9dc 100%)",
  },
  {
    name: "Anniversary",
    emoji: "💕",
    desc: "Celebrate love and milestones",
    tint: "linear-gradient(135deg, #fff5f6 0%, #fbdde3 100%)",
  },
  {
    name: "Corporate",
    emoji: "🏢",
    desc: "Impress your team and clients",
    tint: "linear-gradient(135deg, #fdf8f5 0%, #f3e6ea 100%)",
  },
  {
    name: "Kids",
    emoji: "🎈",
    desc: "Fun, colourful, and delicious",
    tint: "linear-gradient(135deg, #fff8f2 0%, #fde4e6 100%)",
  },
  {
    name: "Custom",
    emoji: "✨",
    desc: "Your vision, our craft",
    tint: "linear-gradient(135deg, #fff5f6 0%, #f9e2ea 100%)",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "The Dreamy Pastel cake was absolutely stunning. Everyone at the party was asking where I got it. Tasted even better than it looked!",
    rating: 5,
  },
  {
    name: "James T.",
    text: "Oh!mg Treats made our wedding cake and it was beyond perfect. The flavors, the design, the attention to detail — flawless.",
    rating: 5,
  },
  {
    name: "Priya K.",
    text: "Ordered a custom birthday cake for my daughter and she was over the moon. The rainbow cake was a huge hit with all the kids!",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden md:min-h-[780px] flex items-center"
        style={{
          background:
            "linear-gradient(90deg, #fdf3f0 0%, #fbe7e8 55%, #f7dadb 100%)",
        }}
      >
        {/* Desktop cake slider, full-bleed right, fading into the background */}
        <div className="hidden md:block absolute right-0 top-0 h-full w-[56%]">
          <div
            className="absolute inset-0"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 42%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 42%)",
            }}
          >
            <HeroSlider slides={heroSlides} className="w-full h-full" />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[38%]"
            style={{
              background:
                "linear-gradient(to right, #fbe7e8 0%, rgba(251,231,232,0.75) 45%, rgba(251,231,232,0) 100%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-36 relative w-full">
          <div className="md:w-[50%]">
            <h1
              className="text-[2.6rem] sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight"
              style={{
                color: "#1f1f1f",
                fontWeight: 800,
                fontFamily: "var(--font-inter), system-ui, sans-serif",
              }}
            >
              Every celebration
              <br />
              deserves a{" "}
              <span
                style={{
                  fontFamily: "var(--font-script), cursive",
                  color: "#ec4b67",
                  fontWeight: 700,
                }}
              >
                showstopper
              </span>
            </h1>
            <p
              className="mt-6 text-base md:text-lg leading-relaxed max-w-[30rem] font-medium"
              style={{ color: "#6b6b6b" }}
            >
              Handmade cakes baked only after you order. Soft sponge, rich
              fillings, and a design made for your day. Delivered to your door.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold transition-colors"
                style={{ backgroundColor: "#ec4b67" }}
              >
                Place an order
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border transition-colors"
                style={{
                  borderColor: "#f2b8c0",
                  color: "#ec4b67",
                  backgroundColor: "#ffffff",
                }}
              >
                Contact us
              </Link>
            </div>
          </div>

          {/* Mobile cake slider */}
          <div className="relative md:hidden mt-10">
            <HeroSlider
              slides={heroSlides}
              className="w-full h-[320px] rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* Signature Cakes */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "#ec4b67" }}
            >
              Bestsellers
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-brown leading-tight mt-3">
              Signature Cakes
            </h2>
            <p className="text-brown-light mt-3">
              Handcrafted with love and the finest ingredients. Pick a cake and
              make it yours.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#ec4b67" }}
            >
              View all cakes <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Shop by occasion */}
      <section className="py-20 md:py-28" style={{ backgroundColor: "#fdf8f5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "#ec4b67" }}
            >
              Occasions
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-brown leading-tight mt-3">
              Shop by Occasion
            </h2>
            <p className="text-brown-light mt-3">
              Find the perfect cake for every moment worth celebrating.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {occasions.map((occ) => (
              <Link
                key={occ.name}
                href={`/shop?occasion=${occ.name}`}
                className="group relative overflow-hidden flex flex-col rounded-3xl p-6 md:p-7 border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] hover:shadow-[0_14px_36px_rgba(236,75,103,0.14)] hover:-translate-y-1 transition-all duration-300"
                style={{ background: occ.tint }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -bottom-6 text-[6.5rem] md:text-[7.5rem] leading-none opacity-[0.12] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                >
                  {occ.emoji}
                </span>
                <div className="relative flex items-start justify-between mb-6">
                  <span
                    className="h-14 w-14 md:h-16 md:w-16 rounded-2xl flex items-center justify-center text-2xl md:text-3xl bg-white shadow-[0_4px_14px_rgba(236,75,103,0.10)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                  >
                    {occ.emoji}
                  </span>
                  <span
                    className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold bg-white/80 border border-[#f6e4e4] transition-all duration-300 group-hover:bg-[#ec4b67] group-hover:text-white group-hover:border-[#ec4b67]"
                    style={{ color: "#ec4b67" }}
                    aria-hidden
                  >
                    →
                  </span>
                </div>
                <div className="relative mt-auto">
                  <h3
                    className="font-serif text-xl md:text-2xl font-black"
                    style={{ color: "#1f1f1f" }}
                  >
                    {occ.name}
                  </h3>
                  <p
                    className="text-sm mt-1.5 leading-relaxed"
                    style={{ color: "#6b6b6b" }}
                  >
                    {occ.desc}
                  </p>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-all duration-300 group-hover:gap-2"
                    style={{ color: "#ec4b67" }}
                  >
                    Shop now <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "#ec4b67" }}
            >
              Testimonials
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-brown leading-tight mt-3">
              What People Say
            </h2>
            <p className="text-brown-light mt-3">
              Real words from customers who celebrated with our cakes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col bg-white rounded-3xl p-7 border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i} className="text-lg" style={{ color: "#ec4b67" }}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span
                    aria-hidden
                    className="font-serif text-5xl leading-none"
                    style={{ color: "#fdf0f1" }}
                  >
                    &ldquo;
                  </span>
                </div>
                <blockquote
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "#6b6b6b" }}
                >
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-[#f6e4e4] flex items-center gap-3">
                  <span
                    className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold"
                    style={{ backgroundColor: "#fdf0f1", color: "#ec4b67" }}
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span
                      className="block text-sm font-semibold"
                      style={{ color: "#1f1f1f" }}
                    >
                      {t.name}
                    </span>
                    <span
                      className="block text-xs"
                      style={{ color: "#9a9a9a" }}
                    >
                      Verified customer
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 md:py-24"
        style={{
          background:
            "linear-gradient(90deg, #fdf3f0 0%, #fbe7e8 55%, #f7dadb 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: "#ec4b67" }}
          >
            Ready when you are
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl font-black leading-tight mt-3 mb-4"
            style={{ color: "#1f1f1f" }}
          >
            Ready to celebrate?
          </h2>
          <p
            className="mb-8 text-base md:text-lg font-medium"
            style={{ color: "#6b6b6b" }}
          >
            Browse our collection or design your dream cake with our custom cake form.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#ec4b67" }}
            >
              Shop Now <span aria-hidden>→</span>
            </Link>
            <Link
              href="/custom-cake"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
              style={{ borderColor: "#f2b8c0", color: "#ec4b67" }}
            >
              Custom Cake Request
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
