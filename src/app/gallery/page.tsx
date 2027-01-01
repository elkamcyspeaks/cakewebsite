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
  { id: 1, label: "Dreamy Pastel", category: "Celebration", image: "/cakes/hero-cake-1.jpg" },
  { id: 2, label: "Vintage Berry", category: "Celebration", image: "/cakes/hero-cake-2.jpg" },
  { id: 3, label: "Golden Noir", category: "Celebration", image: "/cakes/hero-cake-3.jpg" },
  { id: 4, label: "Wedding Elegance", category: "Wedding", image: "/cakes/hero-cake-1.jpg" },
  { id: 5, label: "Butterfly Cascade", category: "Celebration", image: "/cakes/hero-cake-3.jpg" },
  { id: 6, label: "Rainbow Pop", category: "Birthday", image: "/cakes/hero-cake-2.jpg" },
  { id: 7, label: "Red Velvet Cloud", category: "Celebration", image: "/cakes/hero-cake-2.jpg" },
  { id: 8, label: "Vintage Bow Heart", category: "Anniversary", image: "/cakes/hero-cake-1.jpg" },
  { id: 9, label: "Cupcake Box", category: "Cupcakes", image: "/cakes/hero-cake-3.jpg" },
  { id: 10, label: "Birthday Sparkle", category: "Birthday", image: "/cakes/hero-cake-1.jpg" },
  { id: 11, label: "Floral Tier", category: "Wedding", image: "/cakes/hero-cake-2.jpg" },
  { id: 12, label: "Chocolate Drip", category: "Celebration", image: "/cakes/hero-cake-3.jpg" },
];

const categories = ["All", "Celebration", "Wedding", "Birthday", "Cupcakes", "Anniversary"];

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
