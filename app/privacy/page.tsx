import type { Metadata } from "next";
import { PageHero, Section, Confirm } from "@/components/ui";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Across the Water uses the details you send through this website.",
};

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy notice" title="How we use your details" />
      <Section tone="paper">
        <div className="prose-atw">
          <Confirm note="who the data controller is (partnership terms), and a review of this notice before launch" />
          <h2>What we collect</h2>
          <p>
            When you use the contact form we collect your name, email, company and message. When you request a UK
            Snapshot we also collect your company website, the LinkedIn profiles you give us, and what you tell us
            about your UK plans.
          </p>
          <h2>Why we use it</h2>
          <ul>
            <li>To reply to your message.</li>
            <li>To prepare your UK Snapshot and contact you about it.</li>
          </ul>
          <p>We don&apos;t sell your details or add you to a mailing list.</p>
          <h2>Where it goes</h2>
          <p>
            Contact messages are emailed to us. UK Snapshot requests are stored in a private working spreadsheet
            that only Patrick Lynch and JP Murphy use.
          </p>
          <Confirm note="how long requests are kept" />
          <h2 id="analytics">Analytics and cookies</h2>
          <p>
            We use Vercel Web Analytics to count page visits. It doesn&apos;t use cookies or identify you
            personally.
          </p>
          <p>
            We also use Google Analytics to see how people find and use the site, for example which pages they read
            and whether they send a form. We use it only to produce statistics that help us improve the site. It sets
            cookies (named <code>_ga</code>) that last up to two years.
          </p>
          <p>
            Google processes this data on our behalf. We have switched off Google Signals, advertising features and
            Google&apos;s data-sharing settings, so it isn&apos;t used for advertising or linked to your Google
            account. We don&apos;t send Google your name, email or anything you type into a form.
          </p>
          <p>
            You can turn Google Analytics off at any time, free of charge, with the Cookie settings link at the bottom
            of every page. Once it&apos;s off, it stays off on this browser and we remove its cookies.
          </p>
          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete the details we hold about you. Email{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
