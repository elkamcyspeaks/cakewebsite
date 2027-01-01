"use client";

import { useState } from "react";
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
  field,
  label as labelClass,
  primaryButton,
} from "@/lib/ui";

const contactRows: { icon: string; text: string; href?: string; external?: boolean }[] = [
  {
    icon: "📍",
    text: site.address,
  },
  {
    icon: "📞",
    text: site.phoneDisplay,
    href: site.phoneHref,
  },
  {
    icon: "✉️",
    text: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: "📸",
    text: `Instagram ${site.instagramHandle}`,
    href: site.instagramUrl,
    external: true,
  },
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
        subtitle="We'd love to hear from you. Reach out with any questions or order enquiries."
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
                Contact Us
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
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        className="leading-relaxed pt-1.5 break-all transition-colors hover:text-[#ec4b67]"
                        style={{ color: MUTED }}
                      >
                        {row.text}
                      </a>
                    ) : (
                      <span
                        className="leading-relaxed pt-1.5"
                        style={{ color: MUTED }}
                      >
                        {row.text}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`${card} p-6 md:p-7 text-center`}
              style={{ backgroundColor: SOFT_BG }}
            >
              <span
                className="h-14 w-14 mx-auto rounded-full flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: ICON_BG }}
                aria-hidden
              >
                💬
              </span>
              <h2
                className="font-serif text-xl font-black mb-2"
                style={{ color: INK }}
              >
                Prefer to chat?
              </h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: MUTED }}>
                Send a message on WhatsApp or call us. We reply as soon as we
                can.
              </p>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${primaryButton} px-6 py-3 text-sm`}
              >
                Message on WhatsApp
              </a>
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

        {/* Map */}
        <div className={`${card} mt-8 overflow-hidden`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-5 md:px-7">
            <div>
              <span className={eyebrow} style={{ color: ACCENT }}>
                Find us
              </span>
              <h2
                className="font-serif text-2xl font-black mt-1"
                style={{ color: INK }}
              >
                Based in {site.address}
              </h2>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-80 shrink-0"
              style={{ color: ACCENT }}
            >
              Open in Google Maps <span aria-hidden>→</span>
            </a>
          </div>
          <iframe
            title={`Map of ${site.address}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
            className="w-full h-[300px] md:h-[380px] border-0 block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );
}
