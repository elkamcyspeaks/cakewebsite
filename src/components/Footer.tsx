import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";
import { ACCENT, MUTED, eyebrow } from "@/lib/ui";

const quickLinks = [
  { href: "/shop", label: "Shop Cakes" },
  { href: "/custom-cake", label: "Bespoke Cake Enquiry" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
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
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo size="sm" />
            </div>
            <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
              Bespoke celebration cakes, elegant wedding cakes and luxury
              dessert experiences. Based in Liverpool.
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
              Contact Us
            </h4>
            <ul
              className="space-y-2.5 text-sm leading-relaxed"
              style={{ color: MUTED }}
            >
              <li>{site.address}</li>
              <li>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-[#ec4b67]"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-[#ec4b67]"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#ec4b67]"
                >
                  Instagram {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Statement */}
          <div>
            <h4 className={`${eyebrow} mb-4`} style={{ color: ACCENT }}>
              {site.tagline}
            </h4>
            <p className="text-sm leading-relaxed mb-5" style={{ color: MUTED }}>
              It&apos;s more than just cakes. It&apos;s about creativity,
              connection, growth and making life&apos;s special moments even
              sweeter.
            </p>
            <Link
              href="/custom-cake"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              Order your cake <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div
          className="border-t border-[#f0d6d9] mt-10 pt-6 text-center text-sm"
          style={{ color: MUTED }}
        >
          <p>
            &copy; 2026 {site.name}. All rights reserved. &middot;{" "}
            {site.tagline}.
          </p>
          <p className="mt-2">
            Designed &amp; Built by{" "}
            <a
              href="https://emmanuelkm.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2 transition-colors hover:text-[#ec4b67]"
              style={{ color: ACCENT }}
            >
              El Kamcy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
