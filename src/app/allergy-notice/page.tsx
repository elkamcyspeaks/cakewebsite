import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { HelpCard, InfoLink } from "@/components/InfoPage";
import { site } from "@/lib/site";
import {
  ACCENT,
  ICON_BG,
  INK,
  MUTED,
  SOFT_BG,
  card,
  eyebrow,
} from "@/lib/ui";

export const metadata: Metadata = {
  title: `Allergy Notice | ${site.name}`,
  description:
    "Allergen information for Oh!mg Treats cakes and desserts, including the 14 major allergens handled in our Liverpool kitchen.",
};

const allergens = [
  "Celery",
  "Cereals with gluten",
  "Crustaceans",
  "Eggs",
  "Fish",
  "Lupin",
  "Milk",
  "Molluscs",
  "Mustard",
  "Nuts",
  "Peanuts",
  "Sesame",
  "Soya",
  "Sulphites",
];

const orderSteps = [
  "Tell us the allergen and how severe the allergy is.",
  "We can share the full ingredient list for your cake before you confirm.",
  "We can offer gluten-free, dairy-free, vegan and nut-free recipes on request, with the same trace risk.",
  "For a severe allergy, we may advise against ordering. This is to keep you safe.",
];

function Check() {
  return (
    <span
      className="mt-0.5 h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
      style={{ backgroundColor: ICON_BG, color: ACCENT }}
      aria-hidden
    >
      ✓
    </span>
  );
}

export default function AllergyNoticePage() {
  return (
    <>
      <PageHeader
        eyebrow="Please read"
        title="Allergy Notice"
        subtitle="Your safety matters to us. Please read this notice before you order a cake or dessert."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-6">
        {/* Summary banner */}
        <section
          className={`${card} p-6 md:p-8`}
          style={{
            background: "linear-gradient(135deg, #fdf8f5 0%, #fbe7e8 100%)",
          }}
        >
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-start">
            <span
              className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#fff" }}
              aria-hidden
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke={ACCENT}
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                />
              </svg>
            </span>
            <div>
              <h2
                className="font-serif text-2xl font-black leading-tight mb-2"
                style={{ color: INK }}
              >
                Made in a kitchen that handles all 14 major allergens
              </h2>
              <p
                className="text-sm md:text-[15px] leading-relaxed"
                style={{ color: MUTED }}
              >
                Every cake and dessert is baked in our home kitchen in{" "}
                {site.address}. We cannot promise that any cake is free from
                traces of an allergen. This includes cakes marked as
                gluten-free, dairy-free, vegan or nut-free.
              </p>
              <p
                className="mt-4 text-xs tracking-wide uppercase"
                style={{ color: MUTED }}
              >
                Last updated: 1 January 2027
              </p>
            </div>
          </div>
        </section>

        {/* Allergen list */}
        <section className={`${card} p-6 md:p-8`}>
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <span className={`${eyebrow} block mb-1.5`} style={{ color: ACCENT }}>
                What we handle
              </span>
              <h2
                className="font-serif text-2xl font-black leading-tight"
                style={{ color: INK }}
              >
                The 14 major allergens
              </h2>
            </div>
            <span
              className="inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold"
              style={{ backgroundColor: ICON_BG, color: ACCENT }}
            >
              All 14 in one kitchen
            </span>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {allergens.map((label) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium"
                style={{ backgroundColor: SOFT_BG, color: INK }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: ACCENT }}
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* Two column details */}
        <div className="grid md:grid-cols-2 gap-6">
          <section className={`${card} p-6 md:p-8`}>
            <span className={`${eyebrow} block mb-1.5`} style={{ color: ACCENT }}>
              Before you order
            </span>
            <h2
              className="font-serif text-2xl font-black leading-tight mb-3"
              style={{ color: INK }}
            >
              Tell us about your allergy
            </h2>
            <p className="text-sm md:text-[15px] leading-relaxed mb-4" style={{ color: MUTED }}>
              Please tell us about every allergy and dietary need when you place
              your order. For custom cakes, use the notes box on the{" "}
              <InfoLink href="/custom-cake">Custom Cake Request</InfoLink> form.
            </p>
            <ul className="space-y-3 text-sm leading-relaxed" style={{ color: MUTED }}>
              {orderSteps.map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <Check />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            className={`${card} p-6 md:p-8 flex flex-col`}
            style={{ backgroundColor: SOFT_BG }}
          >
            <span
              className="inline-flex w-fit items-center rounded-full px-3.5 py-1.5 text-xs font-semibold mb-3"
              style={{ backgroundColor: ICON_BG, color: ACCENT }}
            >
              Important
            </span>
            <h2
              className="font-serif text-2xl font-black leading-tight mb-3"
              style={{ color: INK }}
            >
              Cross-contact risk
            </h2>
            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: MUTED }}>
              Airborne and surface contact can happen in a busy kitchen. If you
              or a guest has a severe or life-threatening allergy, please
              contact us before you order. We will tell you honestly if we can
              make your cake safely. We may not be able to accept the order.
            </p>
          </section>
        </div>

        {/* Storage */}
        <section className={`${card} p-6 md:p-8`}>
          <span className={`${eyebrow} block mb-1.5`} style={{ color: ACCENT }}>
            After delivery
          </span>
          <h2
            className="font-serif text-2xl font-black leading-tight mb-3"
            style={{ color: INK }}
          >
            Storing and serving your cake
          </h2>
          <div
            className="space-y-3 text-sm md:text-[15px] leading-relaxed"
            style={{ color: MUTED }}
          >
            <p>
              Each order comes with a note about storage and ingredients. Keep
              the cake in its box in a cool, dry place, away from direct
              sunlight. If your cake has fresh cream or fruit, store it in the
              fridge and follow the note we give you.
            </p>
            <p>
              This notice is general guidance only. Full ingredients are
              available on request. See also our{" "}
              <InfoLink href="/terms">Terms &amp; Conditions</InfoLink> and{" "}
              <InfoLink href="/faqs">FAQs</InfoLink>.
            </p>
          </div>
        </section>

        <HelpCard
          title="Not sure about an allergen?"
          text="Ask us before you order. We will check the ingredients and reply as soon as we can."
        />
      </div>
    </>
  );
}
