"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories, occasions } from "@/lib/products";

const ACCENT = "#ec4b67";
const INK = "#1f1f1f";
const MUTED = "#6b6b6b";
const SOFT_BG = "#fdf8f5";
const CARD_BORDER = "#f6e4e4";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialOccasion = searchParams.get("occasion") || "";

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedOccasion, setSelectedOccasion] = useState(initialOccasion);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchOccasion =
        !selectedOccasion || p.occasion.includes(selectedOccasion);
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchOccasion && matchSearch;
    });
  }, [selectedCategory, selectedOccasion, search]);

  const hasFilters =
    selectedCategory !== "All" || selectedOccasion !== "" || search !== "";

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedOccasion("");
    setSearch("");
  };

  const pill = (active: boolean) =>
    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
      active
        ? "text-white shadow-[0_4px_14px_rgba(236,75,103,0.25)]"
        : "bg-white hover:border-[#ecb6bf]"
    }`;

  const pillStyle = (active: boolean) =>
    active
      ? { backgroundColor: ACCENT, borderColor: ACCENT }
      : { borderColor: CARD_BORDER, color: MUTED };

  return (
    <div className="bg-white">
      {/* Page header */}
      <section
        className="py-14 md:py-20"
        style={{
          background:
            "linear-gradient(90deg, #fdf3f0 0%, #fbe7e8 55%, #f7dadb 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: ACCENT }}
          >
            Our Cakes
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-black text-brown leading-tight mt-3">
            Shop All Cakes
          </h1>
          <p className="text-brown-light mt-3 max-w-lg mx-auto">
            Handcrafted with love and the finest ingredients. Filter by
            category or occasion, then pick a cake and make it yours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Filters */}
        <div
          className="rounded-3xl p-5 md:p-7 border shadow-[0_2px_18px_rgba(236,75,103,0.05)]"
          style={{ backgroundColor: SOFT_BG, borderColor: CARD_BORDER }}
        >
          {/* Search */}
          <div className="relative max-w-md">
            <svg
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
              style={{ color: ACCENT }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search cakes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ec4b67]/30 focus:border-[#ec4b67] transition"
              style={{ borderColor: CARD_BORDER, color: INK }}
            />
          </div>

          {/* Category */}
          <div className="mt-6">
            <p
              className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-3"
              style={{ color: MUTED }}
            >
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={pill(selectedCategory === cat)}
                  style={pillStyle(selectedCategory === cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Occasion */}
          <div className="mt-6">
            <p
              className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-3"
              style={{ color: MUTED }}
            >
              Occasion
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedOccasion("")}
                className={pill(selectedOccasion === "")}
                style={pillStyle(selectedOccasion === "")}
              >
                All Occasions
              </button>
              {occasions.map((occ) => (
                <button
                  key={occ}
                  onClick={() => setSelectedOccasion(occ)}
                  className={pill(selectedOccasion === occ)}
                  style={pillStyle(selectedOccasion === occ)}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between gap-4 mt-10 mb-6">
          <p className="text-sm" style={{ color: MUTED }}>
            Showing{" "}
            <span className="font-semibold" style={{ color: INK }}>
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "cake" : "cakes"}
          </p>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ color: ACCENT }}
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Product grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-16 px-6 rounded-3xl border"
            style={{ backgroundColor: SOFT_BG, borderColor: CARD_BORDER }}
          >
            <span
              className="mx-auto mb-4 h-14 w-14 rounded-full flex items-center justify-center text-2xl"
              style={{ backgroundColor: "#fdf0f1" }}
            >
              🔍
            </span>
            <p className="font-semibold" style={{ color: INK }}>
              No cakes found matching your filters.
            </p>
            <p className="text-sm mt-1" style={{ color: MUTED }}>
              Try a different category or occasion.
            </p>
            <button
              onClick={clearFilters}
              className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div
          className="max-w-7xl mx-auto px-4 py-16 text-center text-sm"
          style={{ color: MUTED }}
        >
          Loading shop...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
