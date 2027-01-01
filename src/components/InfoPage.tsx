import Link from "next/link";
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
  primaryButton,
} from "@/lib/ui";

/** Page shell for FAQ, allergy notice, terms, privacy and service pages. */
export default function InfoPage({
  eyebrow: kicker,
  title,
  subtitle,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={kicker} title={title} subtitle={subtitle} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-6">
        {updated && (
          <p
            className="text-xs text-center tracking-wide uppercase"
            style={{ color: MUTED }}
          >
            Last updated: {updated}
          </p>
        )}
        {children}
      </div>
    </>
  );
}

/** One white rounded card with a heading and rich text inside. */
export function InfoCard({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`${card} p-6 md:p-8`}>
      {kicker && (
        <span className={`${eyebrow} block mb-1.5`} style={{ color: ACCENT }}>
          {kicker}
        </span>
      )}
      <h2
        className="font-serif text-2xl font-black leading-tight mb-3"
        style={{ color: INK }}
      >
        {title}
      </h2>
      <div
        className="space-y-3 text-sm md:text-[15px] leading-relaxed [&_strong]:font-semibold [&_strong]:text-[#1f1f1f]"
        style={{ color: MUTED }}
      >
        {children}
      </div>
    </section>
  );
}

/** Short checklist with a soft pink tick chip. */
export function InfoList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((text) => (
        <li key={text} className="flex items-start gap-2.5">
          <span
            className="mt-0.5 h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
            style={{ backgroundColor: ICON_BG, color: ACCENT }}
            aria-hidden
          >
            ✓
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Inline text link in the accent colour. */
export function InfoLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-semibold underline underline-offset-2 transition-opacity hover:opacity-80"
      style={{ color: ACCENT }}
    >
      {children}
    </Link>
  );
}

/** Closing card with contact and WhatsApp actions. */
export function HelpCard({
  title = "Still have a question?",
  text = "Send us a message and we will help you with your order.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div
      className={`${card} p-7 md:p-9 text-center`}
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
        className="font-serif text-2xl font-black mb-2"
        style={{ color: INK }}
      >
        {title}
      </h2>
      <p
        className="text-sm leading-relaxed max-w-md mx-auto mb-6"
        style={{ color: MUTED }}
      >
        {text}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/contact" className={`${primaryButton} px-6 py-3 text-sm`}>
          Contact us
        </Link>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border bg-white transition-colors hover:border-[#ec4b67]"
          style={{ borderColor: "#f2b8c0", color: ACCENT }}
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
