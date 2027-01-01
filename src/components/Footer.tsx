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

const serviceLinks = [
  { href: "/wedding-cakes", label: "Wedding Cakes" },
  { href: "/dessert-catering", label: "Dessert Catering" },
  { href: "/classes-courses", label: "Classes & Courses" },
  { href: "/custom-cake", label: "Custom Cake Request" },
];

const helpLinks = [
  { href: "/faqs", label: "FAQs" },
  { href: "/allergy-notice", label: "Allergy Notice" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

function FooterLinks({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className={`${eyebrow} mb-4`} style={{ color: ACCENT }}>
        {heading}
      </h4>
      <ul className="space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.label}>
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
  );
}

export default function Footer() {
  return (
    <footer
      className="mt-auto border-t border-[#f6e4e4]"
      style={{
        background: "linear-gradient(180deg, #fdf8f5 0%, #fbe7e8 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="mb-4">
              <Logo size="sm" />
            </div>
            <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
              Bespoke celebration cakes, elegant wedding cakes and luxury
              dessert experiences. Based in Liverpool.
            </p>
            <p className="text-sm leading-relaxed mt-4" style={{ color: MUTED }}>
              It&apos;s more than just cakes. It&apos;s about creativity,
              connection, growth and making life&apos;s special moments even
              sweeter.
            </p>
            <Link
              href="/custom-cake"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              Order your cake <span aria-hidden>→</span>
            </Link>
          </div>

          <FooterLinks heading="Explore" links={quickLinks} />
          <FooterLinks heading="Services" links={serviceLinks} />
          <FooterLinks heading="Help" links={helpLinks} />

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
