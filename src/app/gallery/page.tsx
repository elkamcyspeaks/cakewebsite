"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import {
  ACCENT,
  CARD_BORDER,
  ICON_BG,
  INK,
  MUTED,
  card,
  primaryButton,
} from "@/lib/ui";

const galleryItems = [
  { id: 1, label: "White Textured Tier", category: "Wedding", image: "/cakes/wedding-elegance.jpg" },
  { id: 2, label: "Nikkah Celebration Cake", category: "Wedding", image: "/cakes/golden-noir.jpg" },
  { id: 3, label: "Pastel Floral Birthday", category: "Birthday", image: "/cakes/dreamy-pastel.jpg" },
  { id: 4, label: "Pink Satin Drape", category: "Celebration", image: "/cakes/customize-buttercream.jpg" },
  { id: 5, label: "Cloud and Truck First Birthday", category: "Birthday", image: "/cakes/rainbow-pop.jpg" },
  { id: 6, label: "White Floral Tower", category: "Wedding", image: "/cakes/cupcake-box.jpg" },
  { id: 7, label: "Floral Happy Birthday", category: "Birthday", image: "/cakes/butterfly-cascade.jpg" },
  { id: 8, label: "Magenta Bloom Cake", category: "Celebration", image: "/cakes/red-velvet.jpg" },
  { id: 9, label: "Burgundy Bow Birthday", category: "Birthday", image: "/cakes/random-mix.jpg" },
  { id: 10, label: "Green Garden Two Tier", category: "Wedding", image: "/cakes/vintage-berry.jpg" },
  { id: 11, label: "Red Rose Gold Birthday", category: "Birthday", image: "/cakes/red-rose-gold.jpg" },
  { id: 12, label: "Pink Orchid Birthday", category: "Birthday", image: "/cakes/pink-orchid.jpg" },
  { id: 13, label: "White Pearl Floral Cascade", category: "Wedding", image: "/cakes/white-pearl-cascade.jpg" },
  { id: 14, label: "Yellow Two-Tier Celebration", category: "Celebration", image: "/cakes/yellow-two-tier.jpg" },
  { id: 15, label: "Gold and Black Graduation", category: "Celebration", image: "/cakes/graduation-gold.jpg" },
  { id: 16, label: "Pink Graduation Cake", category: "Celebration", image: "/cakes/pink-graduation.jpg" },
];

const categories = ["All", "Celebration", "Wedding", "Birthday"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Our Gallery"
        subtitle="A showcase of our handcrafted cakes and sweet creations."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Filter pills */}
        <div
          className={`${card} p-4 md:p-5 mb-10 flex flex-wrap justify-center gap-2`}
          style={{ backgroundColor: "#fdf8f5" }}
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  active
                    ? "text-white shadow-[0_4px_14px_rgba(236,75,103,0.25)]"
                    : "bg-white hover:border-[#ecb6bf]"
                }`}
                style={
                  active
                    ? { backgroundColor: ACCENT, borderColor: ACCENT }
                    : { borderColor: CARD_BORDER, color: MUTED }
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {filtered.map((item) => (
            <figure
              key={item.id}
              className="group rounded-3xl overflow-hidden bg-white border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] hover:shadow-[0_12px_32px_rgba(236,75,103,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden bg-[#fdf0f1]">
                <img
                  src={item.image}
                  alt={`${item.label} cake`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-4 text-center">
                <p
                  className="text-sm font-semibold"
                  style={{ color: INK }}
                >
                  {item.label}
                </p>
                <span
                  className="mt-1.5 inline-block text-xs font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: ICON_BG, color: ACCENT }}
                >
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-sm mb-5" style={{ color: MUTED }}>
            Follow us on Instagram for daily cake inspiration.
          </p>
          <a
            href="https://instagram.com/ohmg_treats"
            target="_blank"
            rel="noopener noreferrer"
            className={`${primaryButton} px-7 py-3.5`}
          >
            @ohmg_treats
          </a>
        </div>
      </div>
    </>
  );
}
