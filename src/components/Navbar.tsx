"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-cake", label: "Order Cake" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  {
    href: "/wedding-cakes",
    label: "Wedding Cakes",
    desc: "Elegant tiered cakes for your big day",
  },
  {
    href: "/dessert-catering",
    label: "Dessert Catering",
    desc: "Dessert tables for events and parties",
  },
  {
    href: "/classes-courses",
    label: "Classes & Courses",
    desc: "Learn cake decorating with Tolu",
  },
];

const linkClass =
  "px-3 py-2 text-sm font-medium rounded-full transition-colors hover:bg-[#ec4b67]/10 whitespace-nowrap";

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 px-4 pt-4 pb-2"
      style={{
        background:
          "linear-gradient(90deg, #fdf3f0 0%, #fbe7e8 55%, #f7dadb 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative flex items-center justify-between gap-2 h-14 px-4 sm:px-8 rounded-full bg-white/65 backdrop-blur border border-white/70 shadow-[0_4px_20px_rgba(236,75,103,0.07)]">
          {/* Logo: one size per screen width. Wrap in a div so the
              hidden classes always win over the logo's inline-flex. */}
          <div className="sm:hidden">
            <Logo size="xs" />
          </div>
          <div className="hidden sm:block xl:hidden">
            <Logo size="sm" />
          </div>
          <div className="hidden xl:block">
            <Logo size="md" />
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
            <Link
              href={navLinks[0].href}
              className={linkClass}
              style={{ color: "#3a3a3a" }}
            >
              {navLinks[0].label}
            </Link>

            {/* Services dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`${linkClass} inline-flex items-center gap-1`}
                style={{ color: "#3a3a3a" }}
                aria-haspopup="true"
              >
                Services
                <Chevron />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 invisible opacity-0 translate-y-1 transition duration-150 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0">
                <div className="rounded-3xl bg-white border border-[#f6e4e4] shadow-[0_10px_30px_rgba(236,75,103,0.12)] p-2">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 rounded-2xl transition-colors hover:bg-[#fdf0f1]"
                    >
                      <span
                        className="block text-sm font-semibold"
                        style={{ color: "#1f1f1f" }}
                      >
                        {link.label}
                      </span>
                      <span
                        className="block text-xs mt-0.5"
                        style={{ color: "#6b6b6b" }}
                      >
                        {link.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={linkClass}
                style={{ color: "#3a3a3a" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Order now + mobile toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-colors"
              style={{ backgroundColor: "#ec4b67" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <span className="hidden sm:inline">Order now</span>
              <span className="sm:hidden">Cart</span>
              {totalItems > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[11px] font-bold rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
                  style={{ backgroundColor: "#ffffff", color: "#ec4b67" }}
                >
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="lg:hidden p-2 rounded-full transition-colors hover:bg-[#ec4b67]/10"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                style={{ color: "#3a3a3a" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="lg:hidden mt-3 p-3 flex flex-col rounded-3xl bg-white/90 backdrop-blur border border-white/70 shadow-[0_4px_20px_rgba(236,75,103,0.07)]">
            <Link
              href={navLinks[0].href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 text-sm font-medium rounded-full transition-colors hover:bg-[#ec4b67]/10"
              style={{ color: "#3a3a3a" }}
            >
              {navLinks[0].label}
            </Link>

            <span
              className="px-4 pt-2 pb-1 text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "#ec4b67" }}
            >
              Services
            </span>
            <div className="space-y-0.5 mb-1">
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium rounded-full transition-colors hover:bg-[#ec4b67]/10"
                  style={{ color: "#3a3a3a" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium rounded-full transition-colors hover:bg-[#ec4b67]/10"
                style={{ color: "#3a3a3a" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
