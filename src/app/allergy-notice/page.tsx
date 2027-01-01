import type { Metadata } from "next";
import InfoPage, {
  HelpCard,
  InfoCard,
  InfoLink,
  InfoList,
} from "@/components/InfoPage";
import { site } from "@/lib/site";
import { ACCENT, INK, MUTED, eyebrow } from "@/lib/ui";

export const metadata: Metadata = {
  title: `Allergy Notice | ${site.name}`,
  description:
    "Allergen information for Oh!mg Treats cakes and desserts, including the 14 major allergens handled in our Liverpool kitchen.",
};

const allergens = [
  { label: "Celery", emoji: "🥬" },
  { label: "Cereals with gluten", emoji: "🌾" },
  { label: "Crustaceans", emoji: "🦐" },
  { label: "Eggs", emoji: "🥚" },
  { label: "Fish", emoji: "🐟" },
  { label: "Lupin", emoji: "🌼" },
  { label: "Milk", emoji: "🥛" },
  { label: "Molluscs", emoji: "🦪" },
  { label: "Mustard", emoji: "🟡" },
  { label: "Nuts", emoji: "🥜" },
  { label: "Peanuts", emoji: "🥜" },
  { label: "Sesame", emoji: "🌰" },
  { label: "Soya", emoji: "🫘" },
  { label: "Sulphites", emoji: "🍷" },
];

export default function AllergyNoticePage() {
  return (
    <InfoPage
      eyebrow="Please read"
      title="Allergy Notice"
      subtitle="Your safety matters to us. Please read this notice before you order a cake or dessert."
      updated="1 January 2027"
    >
      <InfoCard kicker="Our kitchen" title="Allergens we handle">
        <p>
          Our cakes and desserts are made in a home kitchen in{" "}
          {site.address}. We handle all 14 major allergens in this kitchen,
          including nuts, peanuts, gluten, milk, eggs, soya and sesame.
        </p>
        <p>
          Because we bake all orders in the same kitchen, we cannot promise that
          any cake is free from traces of an allergen. This includes cakes
          marked as gluten-free, dairy-free, vegan or nut-free.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-2">
          {allergens.map((a) => (
            <span
              key={a.label}
              className="flex items-center gap-2 rounded-2xl border border-[#f6e4e4] bg-white px-3 py-2.5 text-xs font-medium"
              style={{ color: INK }}
            >
              <span aria-hidden>{a.emoji}</span>
              {a.label}
            </span>
          ))}
        </div>
      </InfoCard>

      <InfoCard kicker="Before you order" title="Tell us about your allergy">
        <p>
          Please tell us about every allergy and dietary need when you place
          your order. For custom cakes, use the notes box on the{" "}
          <InfoLink href="/custom-cake">Custom Cake Request</InfoLink> form.
        </p>
        <InfoList
          items={[
            "Tell us the allergen and how severe the allergy is.",
            "We can share the full ingredient list for your cake before you confirm.",
            "We can offer gluten-free, dairy-free, vegan and nut-free recipes on request, with the same trace risk.",
            "For a severe allergy, we may advise against ordering. This is to keep you safe.",
          ]}
        />
      </InfoCard>

      <InfoCard kicker="If you have a severe allergy" title="Cross-contact risk">
        <p>
          Airborne and surface contact can happen in a busy kitchen. If you or a
          guest has a severe or life-threatening allergy, please contact us
          before you order. We will tell you honestly if we can make your cake
          safely. We may not be able to accept the order.
        </p>
      </InfoCard>

      <InfoCard kicker="After delivery" title="Storing and serving your cake">
        <p>
          Each order comes with a note about storage and ingredients. Keep the
          cake in its box in a cool, dry place, away from direct sunlight. If
          your cake has fresh cream or fruit, store it in the fridge and follow
          the note we give you.
        </p>
        <p>
          This notice is general guidance only. Full ingredients are available
          on request. See also our{" "}
          <InfoLink href="/terms">Terms &amp; Conditions</InfoLink> and{" "}
          <InfoLink href="/faqs">FAQs</InfoLink>.
        </p>
      </InfoCard>

      <HelpCard
        title="Not sure about an allergen?"
        text="Ask us before you order. We will check the ingredients and reply as soon as we can."
      />
    </InfoPage>
  );
}
