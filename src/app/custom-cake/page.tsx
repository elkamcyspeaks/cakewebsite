"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import SelectField from "@/components/SelectField";
import {
  ACCENT,
  ICON_BG,
  INK,
  MUTED,
  SOFT_BG,
  card,
  eyebrow,
  field,
  label as labelClass,
  primaryButton,
} from "@/lib/ui";

const sizes = ["6 inch (serves 8-10)", "8 inch (serves 12-16)", "10 inch (serves 20-25)", "Tiered (3 tiers)"];
const flavors = ["Vanilla", "Chocolate", "Red Velvet", "Lemon", "Strawberry", "Carrot", "Funfetti"];
const frostings = ["Buttercream", "Cream Cheese", "Whipped Cream", "Ganache", "Fondant"];
const dietary = ["None", "Gluten-Free", "Dairy-Free", "Vegan", "Nut-Free"];

export default function CustomCakePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    size: sizes[0],
    flavor: flavors[0],
    frosting: frostings[0],
    dietary: dietary[0],
    pickupDate: "",
    inscription: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <span
          className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-5"
          style={{ backgroundColor: ICON_BG }}
          aria-hidden
        >
          🎉
        </span>
        <span className={eyebrow} style={{ color: ACCENT }}>
          Thank you
        </span>
        <h1
          className="font-serif text-4xl font-black mb-4 mt-3"
          style={{ color: INK }}
        >
          Request Received!
        </h1>
        <p className="leading-relaxed mb-8" style={{ color: MUTED }}>
          Thank you for your custom cake request. We will review your details
          and get back to you within 24 hours with a quote and confirmation.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className={`${primaryButton} px-7 py-3.5`}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Custom Cake"
        title="Custom Cake Request"
        subtitle="Tell us about your dream cake and we will bring it to life."
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <form onSubmit={handleSubmit} className={`${card} p-6 md:p-10 space-y-8`}>
          {/* Contact info */}
          <section>
            <h2 className="font-serif text-2xl font-black mb-5" style={{ color: INK }}>
              Your details
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cc-name" className={labelClass}>
                  Your Name
                </label>
                <input
                  id="cc-name"
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="cc-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="cc-email"
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="cc-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="cc-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="cc-date" className={labelClass}>
                  Pickup Date
                </label>
                <input
                  id="cc-date"
                  type="date"
                  name="pickupDate"
                  required
                  value={form.pickupDate}
                  onChange={handleChange}
                  className={field}
                />
              </div>
            </div>
          </section>

          {/* Cake details */}
          <section className="border-t border-[#f6e4e4] pt-8">
            <h2 className="font-serif text-2xl font-black mb-5" style={{ color: INK }}>
              The cake
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cc-size" className={labelClass}>
                  Cake Size
                </label>
                <SelectField
                  id="cc-size"
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  className={field}
                >
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </SelectField>
              </div>
              <div>
                <label htmlFor="cc-flavor" className={labelClass}>
                  Flavour
                </label>
                <SelectField
                  id="cc-flavor"
                  name="flavor"
                  value={form.flavor}
                  onChange={handleChange}
                  className={field}
                >
                  {flavors.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </SelectField>
              </div>
              <div>
                <label htmlFor="cc-frosting" className={labelClass}>
                  Frosting
                </label>
                <SelectField
                  id="cc-frosting"
                  name="frosting"
                  value={form.frosting}
                  onChange={handleChange}
                  className={field}
                >
                  {frostings.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </SelectField>
              </div>
              <div>
                <label htmlFor="cc-dietary" className={labelClass}>
                  Dietary Needs
                </label>
                <SelectField
                  id="cc-dietary"
                  name="dietary"
                  value={form.dietary}
                  onChange={handleChange}
                  className={field}
                >
                  {dietary.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </SelectField>
              </div>
            </div>
          </section>

          {/* Finishing touches */}
          <section className="border-t border-[#f6e4e4] pt-8 space-y-5">
            <h2 className="font-serif text-2xl font-black" style={{ color: INK }}>
              Finishing touches
            </h2>
            <div>
              <label htmlFor="cc-inscription" className={labelClass}>
                Inscription / Message on Cake
              </label>
              <input
                id="cc-inscription"
                type="text"
                name="inscription"
                value={form.inscription}
                onChange={handleChange}
                placeholder="e.g. Happy Birthday Sarah!"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="cc-details" className={labelClass}>
                Additional Details / Design Ideas
              </label>
              <textarea
                id="cc-details"
                name="details"
                rows={4}
                value={form.details}
                onChange={handleChange}
                placeholder="Describe your vision, colours, theme, reference images, etc."
                className={`${field} resize-none`}
              />
            </div>

            {/* Reference photo upload */}
            <div>
              <label htmlFor="cc-photo" className={labelClass}>
                Reference Photo (optional)
              </label>
              <div
                className="border-2 border-dashed border-[#f0d6d9] rounded-2xl p-6 text-center"
                style={{ backgroundColor: SOFT_BG }}
              >
                <span
                  className="h-12 w-12 mx-auto rounded-full flex items-center justify-center text-2xl mb-2"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  📷
                </span>
                <p className="text-sm" style={{ color: MUTED }}>
                  Drag and drop an image here, or click to browse
                </p>
                <input
                  id="cc-photo"
                  type="file"
                  accept="image/*"
                  className="mt-3 w-full max-w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[#ec4b67] file:px-4 file:py-2 file:text-white file:font-semibold file:cursor-pointer"
                  style={{ color: MUTED }}
                />
              </div>
            </div>

            {/* Price estimate */}
            <div
              className="rounded-2xl px-5 py-4 flex items-center justify-between gap-4"
              style={{ backgroundColor: ICON_BG }}
            >
              <span className="text-sm" style={{ color: MUTED }}>
                Estimated starting price:
              </span>
              <span
                className="font-serif text-2xl font-black"
                style={{ color: ACCENT }}
              >
                From £80.00
              </span>
            </div>
          </section>

          <button type="submit" className={`${primaryButton} w-full py-4`}>
            Submit Custom Cake Request
          </button>
        </form>
      </div>
    </>
  );
}
