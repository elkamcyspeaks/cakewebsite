import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, {
  HelpCard,
  InfoCard,
  InfoLink,
} from "@/components/InfoPage";
import { site } from "@/lib/site";
import { ACCENT, INK, MUTED, card, eyebrow } from "@/lib/ui";

export const metadata: Metadata = {
  title: `FAQs | ${site.name}`,
  description:
    "Answers to common questions about ordering cakes, lead times, payment, delivery, allergens and classes at Oh!mg Treats in Liverpool.",
};

const groups = [
  {
    kicker: "Ordering",
    items: [
      {
        q: "How do I place an order?",
        a: (
          <>
            You can order cakes from the shop, or send a custom cake request
            with your own design, size and flavours. For weddings and events,
            see{" "}
            <InfoLink href="/wedding-cakes">Wedding Cakes</InfoLink> and{" "}
            <InfoLink href="/dessert-catering">Dessert Catering</InfoLink>.
            You can also message us on WhatsApp or Instagram.
          </>
        ),
      },
      {
        q: "How far in advance should I order?",
        a: "Please order celebration cakes at least 2 weeks before your date. For wedding cakes and large dessert orders, please give us 4 to 6 weeks. We will always try to help with short notice if our diary has space.",
      },
      {
        q: "Can I order a cake for a specific theme or person?",
        a: "Yes. Tell us the occasion, colours, theme and any ideas you love. Share a reference photo if you have one. We will design a cake that fits your celebration.",
      },
      {
        q: "Do you make wedding cakes?",
        a: (
          <>
            Yes. We design bespoke wedding cakes, from single tiers to multi-tier
            centrepieces. Read more on the{" "}
            <InfoLink href="/wedding-cakes">Wedding Cakes</InfoLink> page.
          </>
        ),
      },
    ],
  },
  {
    kicker: "Payment",
    items: [
      {
        q: "How do I pay, and do you take a deposit?",
        a: "We confirm your order and price before you pay. A deposit secures your date, and the balance is due before delivery or collection. We will send you the exact amounts with your quote.",
      },
      {
        q: "Can I change or cancel my order?",
        a: (
          <>
            Yes, please tell us as early as you can. Changes depend on how much
            work is already done. Cancellation and refund rules are in our{" "}
            <InfoLink href="/terms">Terms &amp; Conditions</InfoLink>.
          </>
        ),
      },
    ],
  },
  {
    kicker: "Delivery",
    items: [
      {
        q: "Do you deliver?",
        a: "Yes. We deliver in Liverpool and nearby areas. The delivery fee depends on the distance and the size of your order. You can also collect your cake from us by appointment.",
      },
      {
        q: "How should I store my cake?",
        a: "Keep your cake in a cool, dry place away from direct sunlight. Store it in the box until you serve it. If your cake has fresh cream or fruit, follow the storage note we give you with the cake.",
      },
    ],
  },
  {
    kicker: "Dietary needs",
    items: [
      {
        q: "Can you make gluten-free, vegan or nut-free cakes?",
        a: (
          <>
            We offer gluten-free, dairy-free, vegan and nut-free options on
            request. Our kitchen handles all major allergens, so we cannot
            promise a cake is free from traces. Please read our{" "}
            <InfoLink href="/allergy-notice">Allergy Notice</InfoLink> and tell
            us about any allergy when you order.
          </>
        ),
      },
      {
        q: "Where can I see the ingredients?",
        a: "Ask us for the full ingredient list for any cake before you order. We will share it with your quote.",
      },
    ],
  },
  {
    kicker: "Classes & more",
    items: [
      {
        q: "Do you teach cake decorating?",
        a: (
          <>
            Yes. Tolu runs one-to-one classes, practical training, online
            courses and mentoring for bakers. See{" "}
            <InfoLink href="/classes-courses">Classes &amp; Courses</InfoLink>{" "}
            for details.
          </>
        ),
      },
      {
        q: "What is Oh!mg Crafts?",
        a: "Oh!mg Crafts is our sister brand. It sells quality baking tools and decorating supplies, and runs cake topper design training.",
      },
      {
        q: "Is the online shop real?",
        a: "This website is a demonstration store. Orders, payments and forms do not take money or send real orders yet. To order for real, please contact us on WhatsApp or Instagram.",
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <InfoPage
      eyebrow="Help Centre"
      title="Frequently Asked Questions"
      subtitle="Everything you need to know about ordering, delivery, allergens and classes."
    >
      {groups.map((group) => (
        <InfoCard key={group.kicker} title={group.kicker}>
          <div className="space-y-3">
            {group.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-[#f6e4e4] bg-white open:bg-[#fdf8f5] open:shadow-[0_2px_18px_rgba(236,75,103,0.06)] transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span
                    className="text-sm md:text-[15px] font-semibold"
                    style={{ color: INK }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="h-7 w-7 rounded-full flex items-center justify-center text-base font-medium shrink-0 transition-transform duration-200 group-open:rotate-45"
                    style={{ backgroundColor: "#fdf0f1", color: ACCENT }}
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <div
                  className="px-5 pb-5 -mt-1 text-sm leading-relaxed"
                  style={{ color: MUTED }}
                >
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </InfoCard>
      ))}

      <div className={`${card} p-6 md:p-8 text-center`}>
        <span className={`${eyebrow} block mb-1.5`} style={{ color: ACCENT }}>
          Quick links
        </span>
        <h2
          className="font-serif text-2xl font-black mb-4"
          style={{ color: INK }}
        >
          Useful pages
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5 text-sm">
          {[
            { href: "/custom-cake", label: "Custom Cake Request" },
            { href: "/wedding-cakes", label: "Wedding Cakes" },
            { href: "/dessert-catering", label: "Dessert Catering" },
            { href: "/classes-courses", label: "Classes & Courses" },
            { href: "/allergy-notice", label: "Allergy Notice" },
            { href: "/terms", label: "Terms & Conditions" },
            { href: "/privacy", label: "Privacy Policy" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full border border-[#f6e4e4] bg-white font-medium transition-colors hover:border-[#ec4b67] hover:text-[#ec4b67]"
              style={{ color: MUTED }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <HelpCard />
    </InfoPage>
  );
}
