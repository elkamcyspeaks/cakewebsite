"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import SelectField from "@/components/SelectField";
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
  field,
  label as labelClass,
  primaryButton,
} from "@/lib/ui";

const sizes = ["6 inch (serves 8-10)", "8 inch (serves 12-16)", "10 inch (serves 20-25)", "Tiered (3 tiers)"];
const flavors = ["Vanilla", "Chocolate", "Red Velvet", "Lemon", "Strawberry", "Carrot", "Funfetti"];
const frostings = ["Buttercream", "Cream Cheese", "Whipped Cream", "Ganache", "Fondant"];
const dietary = ["None", "Gluten-Free", "Dairy-Free", "Vegan", "Nut-Free"];

const steps = [
  {
    title: "Share your idea",
    text: "Fill in the form with your date, size, flavours and any design ideas.",
  },
  {
    title: "Get your quote",
    text: "We review your request and reply within 24 hours with a price and details.",
  },
  {
    title: "Confirm and relax",
    text: "Once you say yes, we bake your cake fresh for your date.",
  },
];

function StepHeading({
  step,
  title,
  text,
}: {
  step: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="flex items-start gap-3 mb-5">
      <span
        className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
        style={{ backgroundColor: ICON_BG, color: ACCENT }}
        aria-hidden
      >
        {step}
      </span>
      <div>
        <h2
          className="font-serif text-2xl font-black leading-tight"
          style={{ color: INK }}
        >
          {title}
        </h2>
        {text && (
          <p className="text-sm mt-1" style={{ color: MUTED }}>
            {text}
          </p>
        )}
      </div>
    </div>
  );
}

export default function CustomCakePage() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");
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
      <>
        <PageHeader
          eyebrow="Custom Cake"
          title="Custom Cake Request"
          subtitle="Tell us about your dream cake and we will bring it to life."
        />
        <div className="max-w-2xl mx-auto px-4 py-14 md:py-20">
          <div className={`${card} p-8 md:p-12 text-center`}>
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
            <h2
              className="font-serif text-3xl md:text-4xl font-black mb-4 mt-3"
              style={{ color: INK }}
            >
              Request Received!
            </h2>
            <p className="leading-relaxed mb-8" style={{ color: MUTED }}>
              Thank you for your custom cake request. We will review your
              details and get back to you within 24 hours with a quote and
              confirmation.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className={`${primaryButton} px-7 py-3.5`}
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Custom Cake"
        title="Custom Cake Request"
        subtitle="Tell us about your dream cake and we will bring it to life."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-8 items-start">
          {/* Side panel */}
          <aside className="lg:sticky lg:top-24 space-y-5">
            <div
              className={`${card} p-6 md:p-7`}
              style={{ background: HERO_GRADIENT }}
            >
              <span className={eyebrow} style={{ color: ACCENT }}>
                How it works
              </span>
              <h2
                className="font-serif text-2xl font-black mt-2 mb-6"
                style={{ color: INK }}
              >
                From idea to cake
              </h2>
              <ol className="space-y-5">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span
                      className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                      style={{ backgroundColor: "#ffffff", color: ACCENT }}
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: INK }}
                      >
                        {step.title}
                      </p>
                      <p
                        className="text-sm leading-relaxed mt-0.5"
                        style={{ color: MUTED }}
                      >
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className={`${card} p-6`}>
              <p className="text-sm font-semibold mb-1" style={{ color: INK }}>
                Not sure where to start?
              </p>
              <p className="text-sm leading-relaxed mb-4" style={{ color: MUTED }}>
                Send us a message and we will help you plan your cake.
              </p>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-80"
                style={{ color: ACCENT }}
              >
                Chat on WhatsApp <span aria-hidden>→</span>
              </a>
            </div>
          </aside>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`${card} overflow-hidden`}
          >
            <div
              className="px-6 md:px-10 py-6 flex items-center justify-between gap-4 border-b border-[#f6e4e4]"
              style={{ backgroundColor: SOFT_BG }}
            >
              <div>
                <span className={eyebrow} style={{ color: ACCENT }}>
                  Bespoke enquiry
                </span>
                <h2
                  className="font-serif text-2xl md:text-3xl font-black mt-1"
                  style={{ color: INK }}
                >
                  Tell us about your cake
                </h2>
              </div>
              <span
                className="hidden sm:flex h-12 w-12 rounded-full items-center justify-center text-2xl shrink-0"
                style={{ backgroundColor: ICON_BG }}
                aria-hidden
              >
                🎂
              </span>
            </div>

            <div className="p-6 md:p-10 space-y-9">
              {/* Contact info */}
              <section>
                <StepHeading step="01" title="Your details" />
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
              <section className="border-t border-[#f6e4e4] pt-9">
                <StepHeading step="02" title="The cake" />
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
              <section className="border-t border-[#f6e4e4] pt-9 space-y-5">
                <StepHeading step="03" title="Finishing touches" />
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
                    Reference Photo{" "}
                    <span className="font-normal" style={{ color: MUTED }}>
                      (optional)
                    </span>
                  </label>
                  <label
                    htmlFor="cc-photo"
                    className="block cursor-pointer border-2 border-dashed border-[#f0d6d9] rounded-2xl p-6 text-center transition-colors hover:border-[#ec4b67]"
                    style={{ backgroundColor: SOFT_BG }}
                  >
                    <span
                      className="h-12 w-12 mx-auto rounded-full flex items-center justify-center text-2xl mb-2"
                      style={{ backgroundColor: ICON_BG }}
                      aria-hidden
                    >
                      📷
                    </span>
                    <p className="text-sm font-semibold" style={{ color: INK }}>
                      {fileName || "Click to add a photo"}
                    </p>
                    <p className="text-xs mt-1" style={{ color: MUTED }}>
                      JPG or PNG. A design you love helps us plan.
                    </p>
                    <input
                      id="cc-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setFileName(e.target.files?.[0]?.name ?? "")
                      }
                      className="sr-only"
                    />
                  </label>
                </div>

                {/* Price estimate */}
                <div
                  className="rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-2"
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
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
