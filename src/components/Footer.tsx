"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";

const BG = "#42201c";
const GOLD = "#f0990c";
const BAR = "#964322";
const CARD = "#823a20";
const TEXT = "#f5e9e5";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/shop", label: "Shop Cakes" },
  { href: "/custom-cake", label: "Custom Cake" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const helpLinks = [
  { href: "/faqs", label: "FAQs" },
  { href: "/allergy-notice", label: "Allergy Notice" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

function Chevron() {
  return (
    <svg
      width="9"
      height="13"
      viewBox="0 0 9 13"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M1.5 1.5L7 6.5L1.5 11.5"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FooterLinks({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-serif text-xl font-bold text-white mb-5">
        {heading}
      </h4>
      <ul className="space-y-3 text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-[#f0990c]"
              style={{ color: TEXT }}
            >
              <Chevron />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const contactRows = [
  {
    icon: (
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    ),
    text: site.address,
  },
  {
    icon: (
      <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    ),
    text: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: (
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
    ),
    text: site.phoneDisplay,
    href: site.phoneHref,
  },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="mt-auto" style={{ background: BG, color: TEXT }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.3fr] gap-x-8 gap-y-10">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <Logo variant="dark" size="md" />
            </div>
            <p className="text-[15px] leading-relaxed" style={{ color: TEXT }}>
              Bespoke celebration cakes, elegant wedding cakes and luxury
              dessert experiences. Based in Liverpool.
            </p>
            <p
              className="text-[15px] leading-relaxed mt-4"
              style={{ color: TEXT }}
            >
              It&apos;s more than just cakes. It&apos;s about creativity,
              connection and making life&apos;s special moments sweeter.
            </p>
          </div>

          <FooterLinks heading="Quick Links" links={quickLinks} />
          <FooterLinks heading="Support Links" links={helpLinks} />

          {/* Locations */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-5">
              Locations
            </h4>
            <ul className="space-y-3.5 text-[15px]">
              {contactRows.map((row) => (
                <li key={row.text} className="flex items-start gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={GOLD}
                    aria-hidden="true"
                    className="shrink-0 mt-0.5"
                  >
                    {row.icon}
                  </svg>
                  {row.href ? (
                    <a
                      href={row.href}
                      className="break-all transition-colors hover:text-[#f0990c]"
                      style={{ color: TEXT }}
                    >
                      {row.text}
                    </a>
                  ) : (
                    <span style={{ color: TEXT }}>{row.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Second row: social + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr_1fr_1.3fr] gap-x-8 gap-y-8 mt-12 items-start">
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-5">
              Social Media
            </h4>
            <div className="flex gap-2.5">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${site.instagramHandle}`}
                className="w-11 h-11 rounded-[4px] flex items-center justify-center text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: GOLD }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-11 h-11 rounded-[4px] flex items-center justify-center text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: GOLD }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div
            className="lg:col-span-3 rounded-[5px] px-6 py-7 md:px-9 md:py-8"
            style={{ backgroundColor: CARD }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-md">
                <h4
                  className="font-serif text-2xl font-bold"
                  style={{ color: GOLD }}
                >
                  Subscribe Newsletter
                </h4>
                <p
                  className="text-[15px] leading-relaxed mt-3"
                  style={{ color: TEXT }}
                >
                  Get sweet news, new flavours and seasonal offers from Oh!mg
                  Treats.
                </p>
              </div>

              {subscribed ? (
                <p className="text-[15px] font-semibold" style={{ color: GOLD }}>
                  Thank you! You are on the list.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="flex w-full md:w-[360px] shrink-0"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Your email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    placeholder="Your Email"
                    className="flex-1 min-w-0 h-12 px-4 rounded-l-[4px] bg-white text-sm text-[#1f1f1f] placeholder:text-[#a3a3a3] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-14 h-12 rounded-r-[4px] flex items-center justify-center text-white cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: GOLD }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ backgroundColor: BAR }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/90">
          <p>
            Designed &amp; Built by{" "}
            <a
              href="https://emmanuelkm.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-[#f0990c]"
            >
              El Kamcy
            </a>
          </p>
          <p>
            Copyright &copy; 2026 {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
