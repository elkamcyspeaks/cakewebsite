import Link from "next/link";
import Logo from "@/components/Logo";
import { ACCENT, MUTED, eyebrow, field } from "@/lib/ui";

const quickLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-cake", label: "Custom Cake" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
];

export default function Footer() {
  return (
    <footer
      className="mt-auto border-t border-[#f6e4e4]"
      style={{
        background: "linear-gradient(180deg, #fdf8f5 0%, #fbe7e8 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo size="sm" />
            </div>
            <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
              Handcrafted cakes made with love. Every celebration deserves
              something beautiful and delicious.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className={`${eyebrow} mb-4`} style={{ color: ACCENT }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#ec4b67]"
                    style={{ color: MUTED }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`${eyebrow} mb-4`} style={{ color: ACCENT }}>
              Visit Us
            </h4>
            <ul
              className="space-y-2.5 text-sm leading-relaxed"
              style={{ color: MUTED }}
            >
              <li>123 Baker Street, London</li>
              <li>Mon – Sat: 9am – 6pm</li>
              <li>Sun: 10am – 4pm</li>
              <li>hello@bloomandcrumb.co.uk</li>
              <li>+44 20 1234 5678</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className={`${eyebrow} mb-4`} style={{ color: ACCENT }}>
              Stay Sweet
            </h4>
            <p className="text-sm leading-relaxed mb-4" style={{ color: MUTED }}>
              Subscribe for new flavours, seasonal specials, and baking tips.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                aria-label="Your email"
                className={`${field} rounded-full px-4 py-2.5 text-sm`}
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90 shrink-0"
                style={{ backgroundColor: ACCENT }}
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div
          className="border-t border-[#f0d6d9] mt-10 pt-6 text-center text-sm"
          style={{ color: MUTED }}
        >
          <p>&copy; 2026 Bloom &amp; Crumb. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
