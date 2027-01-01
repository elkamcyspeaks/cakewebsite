import type { Metadata } from "next";
import InfoPage, {
  HelpCard,
  InfoCard,
  InfoLink,
  InfoList,
} from "@/components/InfoPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.name}`,
  description:
    "How Oh!mg Treats in Liverpool collects, uses and protects your personal data.",
};

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="How we collect, use and protect your personal data."
      updated="1 January 2027"
    >
      <InfoCard kicker="01" title="Who we are">
        <p>
          {site.name} is a cake studio based in {site.address}. For the purpose
          of UK data protection law, we are the controller of the personal data
          described in this policy. You can contact us at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold underline underline-offset-2"
            style={{ color: "#ec4b67" }}
          >
            {site.email}
          </a>{" "}
          or on {site.phoneDisplay}.
        </p>
      </InfoCard>

      <InfoCard kicker="02" title="What we collect">
        <InfoList
          items={[
            "Your name, email address and phone number.",
            "Your order details, such as date, size, flavours, design notes and any photos you send.",
            "Messages you send us by form, email, WhatsApp or Instagram.",
            "Reviews and ratings you choose to leave on our product pages.",
            "Basic technical data from our host, such as your IP address, browser type and the pages you visit.",
          ]}
        />
      </InfoCard>

      <InfoCard kicker="03" title="How we use your data">
        <InfoList
          items={[
            "To reply to your enquiry and prepare a quote.",
            "To make, deliver and store your order.",
            "To keep a record of reviews and enquiries.",
            "To keep the website safe and working well.",
            "To tell you about changes to your order.",
          ]}
        />
        <p>
          We do not sell your personal data. We do not send marketing emails
          without your clear permission.
        </p>
      </InfoCard>

      <InfoCard kicker="04" title="Our legal basis">
        <p>
          Under the UK GDPR, we rely on these legal bases: we use your data to
          take steps before you enter a contract with us and to perform that
          contract; we use it for our legitimate interests, such as keeping the
          website safe; and we use it where you give consent, for example when
          you leave a review. Where we rely on consent, you can take it back at
          any time.
        </p>
      </InfoCard>

      <InfoCard kicker="05" title="Who we share it with">
        <InfoList
          items={[
            "Our website host, Netlify, which stores the site and its data.",
            "Google, when your browser loads the map on our contact page.",
            "WhatsApp and Instagram (Meta), if you choose to open those links and send us a message.",
            "Professional advisers or the authorities, where the law requires it.",
          ]}
        />
        <p>
          Some of these providers may process data outside the UK. Where that
          happens, they use lawful safeguards such as standard contractual
          clauses.
        </p>
      </InfoCard>

      <InfoCard kicker="06" title="Cookies">
        <p>
          This site uses only what it needs to work. The map on our{" "}
          <InfoLink href="/contact">Contact page</InfoLink> is loaded from
          Google Maps, and Google may set its own cookies when the map loads.
          We do not use advertising or tracking cookies.
        </p>
      </InfoCard>

      <InfoCard kicker="07" title="How long we keep your data">
        <p>
          We keep order and enquiry records only as long as we need them to
          serve you and to meet our legal and tax duties. We delete data that
          is no longer needed. Reviews stay on the site until you ask us to
          remove them or we decide to remove them.
        </p>
      </InfoCard>

      <InfoCard kicker="08" title="Your rights">
        <p>You have the right to:</p>
        <InfoList
          items={[
            "Ask for a copy of the personal data we hold about you.",
            "Ask us to correct data that is wrong or incomplete.",
            "Ask us to delete your data, where the law allows it.",
            "Ask us to limit or stop using your data.",
            "Take back your consent at any time.",
            "Complain to the Information Commissioner’s Office (ICO) at ico.org.uk.",
          ]}
        />
        <p>
          To use any of these rights, please{" "}
          <InfoLink href="/contact">contact us</InfoLink> or email{" "}
          {site.email}. We will reply within one month.
        </p>
      </InfoCard>

      <InfoCard kicker="09" title="Changes to this policy">
        <p>
          We may update this policy from time to time. The date at the top of
          this page shows the latest version. Please see also our{" "}
          <InfoLink href="/terms">Terms &amp; Conditions</InfoLink> and{" "}
          <InfoLink href="/allergy-notice">Allergy Notice</InfoLink>.
        </p>
      </InfoCard>

      <HelpCard
        title="Question about your data?"
        text="Send us a message and we will help you with your data request."
      />
    </InfoPage>
  );
}
