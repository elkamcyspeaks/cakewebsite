import type { Metadata } from "next";
import InfoPage, {
  HelpCard,
  InfoCard,
  InfoLink,
} from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${site.name}`,
  description:
    "Terms and conditions for cake, wedding cake, dessert catering and class bookings with Oh!mg Treats in Liverpool.",
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Terms & Conditions"
      subtitle="The rules for ordering cakes, desserts and classes from Oh!mg Treats."
      updated="1 January 2027"
    >
      <InfoCard kicker="01" title="About these terms">
        <p>
          These terms apply to every order you place with {site.name}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) based in{" "}
          {site.address}. When you confirm an order with us, you agree to these
          terms. If you have a question, please{" "}
          <InfoLink href="/contact">contact us</InfoLink> before you pay.
        </p>
      </InfoCard>

      <InfoCard kicker="02" title="Quotes and orders">
        <p>
          A quote is valid for 14 days and may change if you change the design,
          size or date. Your order is confirmed only when we accept it in
          writing and you pay the deposit. We may decline an order if our diary
          is full or if we cannot meet your dietary needs safely.
        </p>
      </InfoCard>

      <InfoCard kicker="03" title="Deposits and payment">
        <p>
          We ask for a non-refundable deposit to secure your date. The deposit
          covers the planning and buying of materials for your order. The
          balance is due before delivery or collection. We will send you the
          exact amounts and payment details with your quote.
        </p>
        <p>
          If you do not pay the balance on time, we may move or cancel your
          order. For this website, all payments and forms are demo only. No
          money is taken and no order is placed online.
        </p>
      </InfoCard>

      <InfoCard kicker="04" title="Changes and cancellations">
        <p>
          Send any change request as early as you can. Small changes may be
          free. Large changes, such as size, design or date, may need more time
          and may change the price.
        </p>
        <p>
          If you cancel, the deposit is not refunded. If you cancel within 7
          days of your date, the full balance is still due because the work is
          already in progress or done. If you cancel a wedding or large event
          order, please tell us as early as possible so we can plan with you.
        </p>
      </InfoCard>

      <InfoCard kicker="05" title="Collection and delivery">
        <p>
          Collection is by appointment at a time we agree. Delivery is
          available in Liverpool and nearby areas for a fee that depends on
          distance and order size. Please make sure someone is there to receive
          the order at the agreed time.
        </p>
        <p>
          Once an order is collected or delivered, the care of the cake is with
          you. Please follow the storage note we give you. We are not liable for
          damage that happens after collection or delivery, such as heat, drops
          or transport you arrange yourself.
        </p>
      </InfoCard>

      <InfoCard kicker="06" title="Design, colour and size">
        <p>
          We hand make every cake, so no two cakes look the same. Colours,
          flowers and small details may look slightly different from a photo or
          drawing. All cakes have a natural, handmade finish. We will talk you
          through any choices before we start.
        </p>
      </InfoCard>

      <InfoCard kicker="07" title="Allergens">
        <p>
          All orders are made in a kitchen that handles all 14 major allergens.
          We cannot promise a cake is free from traces of any allergen. Please
          read our <InfoLink href="/allergy-notice">Allergy Notice</InfoLink>{" "}
          and tell us about any allergy when you order.
        </p>
      </InfoCard>

      <InfoCard kicker="08" title="Classes and courses">
        <p>
          Class and course bookings are confirmed when we receive payment. If
          you cannot come, please tell us at least 7 days before the class so we
          can offer your place to someone else. We may move a class date if
          needed, and we will tell you as early as we can.
        </p>
      </InfoCard>

      <InfoCard kicker="09" title="Website use">
        <p>
          The photos, text and designs on this website belong to {site.name}.
          Please do not copy or use them without our written permission. Some
          photos on this site are placeholders until our own photos are ready.
        </p>
      </InfoCard>

      <InfoCard kicker="10" title="Liability and governing law">
        <p>
          We take care to make every order to a high standard. To the extent
          the law allows, our liability is limited to the price you paid for the
          order. Nothing in these terms removes your rights under UK consumer
          law. These terms are governed by the laws of England and Wales.
        </p>
      </InfoCard>

      <HelpCard
        title="Have a question about these terms?"
        text="Send us a message before you order and we will explain anything you are not sure about."
      />
    </InfoPage>
  );
}
