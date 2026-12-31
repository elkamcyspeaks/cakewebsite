"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import SelectField from "@/components/SelectField";
import type { Product } from "@/lib/products";

const flavors = [
  "Vanilla Bean",
  "Chocolate Fudge",
  "Red Velvet",
  "Lemon Zest",
  "Strawberry Cream",
  "Salted Caramel",
];

const colors = [
  { name: "Blush Pink", hex: "#f6c9d0" },
  { name: "Ivory White", hex: "#fbf6ee" },
  { name: "Soft Lilac", hex: "#dcd0f0" },
  { name: "Sage Green", hex: "#c9dcc4" },
  { name: "Butter Yellow", hex: "#f7e6a8" },
  { name: "Chocolate", hex: "#7a4a33" },
];

const addons = [
  { id: "berries", label: "Fresh berries", price: 8 },
  { id: "flowers", label: "Edible flowers", price: 12 },
  { id: "gold", label: "Gold leaf accents", price: 10 },
  { id: "topper", label: "Personalised topper", price: 6 },
  { id: "box", label: "Gift box & ribbon", price: 5 },
];

export default function CakeCustomizer({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [flavor, setFlavor] = useState(flavors[0]);
  const [color, setColor] = useState(colors[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  const addonTotal = addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const total = product.price + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!product.available) return;
    const chosen = addons.filter((a) => selectedAddons.includes(a.id));
    const trimmed = message.trim();
    const details = [
      flavor,
      color.name,
      ...chosen.map((a) => a.label),
      trimmed ? `Message: "${trimmed}"` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      id: [
        product.id,
        flavor,
        color.name,
        ...[...selectedAddons].sort(),
        trimmed,
      ]
        .join("-")
        .toLowerCase()
        .replace(/\s+/g, "-"),
      name: product.name,
      price: total,
      image: product.image,
      details,
    });

    setAdded(true);
    window.setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Breadcrumb */}
      <nav
        className="text-sm mb-6 flex items-center gap-2 flex-wrap"
        style={{ color: "#6b6b6b" }}
      >
        <Link href="/shop" className="hover:underline" style={{ color: "#ec4b67" }}>
          Shop
        </Link>
        <span aria-hidden>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Image */}
        <div className="lg:sticky lg:top-28">
          <div className="rounded-[2rem] overflow-hidden bg-[#fdf0f1] border border-[#f6e4e4]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[300px] md:h-[460px] object-cover"
            />
          </div>
          {product.allergens.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#6b6b6b" }}>
                Allergens:
              </span>
              {product.allergens.map((a) => (
                <span
                  key={a}
                  className="text-xs px-3 py-1 rounded-full"
                  style={{ backgroundColor: "#fdf0f1", color: "#6b6b6b" }}
                >
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Details and options */}
        <div>
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: "#ec4b67" }}
          >
            {product.category}
          </span>
          <h1
            className="text-3xl md:text-4xl font-black leading-tight mt-2"
            style={{ color: "#1f1f1f" }}
          >
            {product.name}
          </h1>
          <p className="mt-3 leading-relaxed" style={{ color: "#6b6b6b" }}>
            {product.description}
          </p>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-bold" style={{ color: "#ec4b67" }}>
              £{total.toFixed(2)}
            </span>
            <span className="text-sm" style={{ color: "#6b6b6b" }}>
              base £{product.price.toFixed(2)}
              {addonTotal > 0 ? ` + £${addonTotal.toFixed(2)} add-ons` : ""}
            </span>
          </div>

          <div className="mt-8 bg-white rounded-3xl border border-[#f6e4e4] shadow-[0_2px_18px_rgba(236,75,103,0.05)] p-6 space-y-7">
            {/* Flavor */}
            <div>
              <label
                htmlFor="flavor"
                className="block text-sm font-semibold mb-2"
                style={{ color: "#1f1f1f" }}
              >
                Flavour
              </label>
              <SelectField
                id="flavor"
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
                className="rounded-2xl border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2"
                style={{ borderColor: "#f0d6d9", color: "#1f1f1f" }}
              >
                {flavors.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </SelectField>
            </div>

            {/* Color */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold" style={{ color: "#1f1f1f" }}>
                  Cake colour
                </span>
                <span className="text-sm" style={{ color: "#6b6b6b" }}>
                  {color.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-label={c.name}
                    aria-pressed={color.name === c.name}
                    title={c.name}
                    className={`h-10 w-10 rounded-full border-2 transition-all ${
                      color.name === c.name
                        ? "ring-2 ring-offset-2"
                        : "hover:scale-110"
                    }`}
                    style={{
                      backgroundColor: c.hex,
                      borderColor: color.name === c.name ? "#ec4b67" : "#efe0e0",
                      // ring color via boxShadow for consistency across browsers
                      boxShadow:
                        color.name === c.name
                          ? "0 0 0 2px #ffffff inset, 0 0 0 4px rgba(236,75,103,0.25)"
                          : undefined,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <span
                className="block text-sm font-semibold mb-2"
                style={{ color: "#1f1f1f" }}
              >
                Add-ons
              </span>
              <div className="space-y-2">
                {addons.map((a) => {
                  const checked = selectedAddons.includes(a.id);
                  return (
                    <label
                      key={a.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-colors"
                      style={{
                        borderColor: checked ? "#ec4b67" : "#f0e2e2",
                        backgroundColor: checked ? "#fff6f7" : "#ffffff",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(a.id)}
                          className="h-4 w-4 accent-[#ec4b67]"
                        />
                        <span className="text-sm" style={{ color: "#1f1f1f" }}>
                          {a.label}
                        </span>
                      </span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: "#ec4b67" }}
                      >
                        +£{a.price.toFixed(2)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Name or message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold mb-2"
                style={{ color: "#1f1f1f" }}
              >
                Name or message on the cake{" "}
                <span className="font-normal" style={{ color: "#6b6b6b" }}>
                  (optional)
                </span>
              </label>
              <input
                id="message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={40}
                placeholder="e.g. Happy Birthday, Mia!"
                className="w-full rounded-2xl border px-4 py-3 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: "#f0d6d9", color: "#1f1f1f" }}
              />
              <p className="mt-1 text-xs" style={{ color: "#6b6b6b" }}>
                {message.length}/40 characters
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.available}
            className="w-full mt-6 py-4 rounded-full text-white font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#ec4b67" }}
          >
            {product.available
              ? `Add to cart · £${total.toFixed(2)}`
              : "Sold out"}
          </button>

          {added && (
            <div
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm"
              style={{ backgroundColor: "#fdf0f1", color: "#1f1f1f" }}
            >
              <span>Added to your cart.</span>
              <Link
                href="/cart"
                className="font-semibold whitespace-nowrap"
                style={{ color: "#ec4b67" }}
              >
                View cart →
              </Link>
            </div>
          )}

          <p className="mt-4 text-center text-xs" style={{ color: "#6b6b6b" }}>
            This is a demo store. No payment is taken at checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
