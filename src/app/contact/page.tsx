"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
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

const contactRows = [
  { icon: "📍", text: "123 Baker Street, London, W1U 6RS, United Kingdom" },
  { icon: "📞", text: "+44 20 1234 5678" },
  { icon: "✉️", text: "hello@bloomandcrumb.co.uk" },
];

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
  { day: "Saturday", time: "9:00 AM – 5:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="We'd love to hear from you. Reach out with any questions or order inquiries."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className={`${card} p-6 md:p-7`}>
              <h2
                className="font-serif text-2xl font-black mb-5"
                style={{ color: INK }}
              >
                Visit Our Bakery
              </h2>
              <ul className="space-y-4 text-sm">
                {contactRows.map((row) => (
                  <li key={row.text} className="flex items-start gap-3">
                    <span
                      className="h-9 w-9 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: ICON_BG }}
                      aria-hidden
                    >
                      {row.icon}
                    </span>
                    <span
                      className="leading-relaxed pt-1.5"
                      style={{ color: MUTED }}
                    >
                      {row.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${card} p-6 md:p-7`}>
              <h2
                className="font-serif text-2xl font-black mb-5"
                style={{ color: INK }}
              >
                Opening Hours
              </h2>
              <ul className="text-sm">
                {hours.map((row, i) => (
                  <li
                    key={row.day}
                    className={`flex justify-between gap-4 py-3 ${
                      i > 0 ? "border-t border-[#f6e4e4]" : ""
                    }`}
                  >
                    <span style={{ color: MUTED }}>{row.day}</span>
                    <span className="font-semibold" style={{ color: INK }}>
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-3xl border border-[#f6e4e4] h-48 flex items-center justify-center"
              style={{ backgroundColor: SOFT_BG }}
            >
              <div className="text-center">
                <span
                  className="h-14 w-14 mx-auto rounded-full flex items-center justify-center text-2xl mb-3"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  🗺️
                </span>
                <p className="text-sm" style={{ color: MUTED }}>
                  Map placeholder
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={`${card} lg:col-span-3 p-6 md:p-9`}>
            {submitted ? (
              <div className="text-center py-14">
                <span
                  className="h-16 w-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-5"
                  style={{ backgroundColor: ICON_BG }}
                  aria-hidden
                >
                  ✅
                </span>
                <span className={eyebrow} style={{ color: ACCENT }}>
                  Thank you
                </span>
                <h2
                  className="font-serif text-2xl md:text-3xl font-black mb-3 mt-3"
                  style={{ color: INK }}
                >
                  Message Sent!
                </h2>
                <p style={{ color: MUTED }}>
                  We&apos;ll get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className={`${primaryButton} mt-7 px-7 py-3.5`}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className={eyebrow} style={{ color: ACCENT }}>
                    Say hello
                  </span>
                  <h2
                    className="font-serif text-2xl md:text-3xl font-black mt-2"
                    style={{ color: INK }}
                  >
                    Send Us a Message
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className={field}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className={labelClass}>
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    className={`${field} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className={`${primaryButton} w-full py-3.5`}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
