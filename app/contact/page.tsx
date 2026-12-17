import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Eyebrow, Confirm, Button } from "@/components/ui";
import { AjaxForm, Field } from "@/components/forms";
import { BOOKING_URL, SITE, CTA } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Book the free 30-minute UK Readiness Review with Patrick Lynch and JP Murphy.",
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Book a call" title={CTA.title}>
        <p>
          The UK Readiness Review is a free 30-minute call with both of us. {CTA.line}
        </p>
      </PageHero>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-[1fr_1.25fr]">
          <div className="space-y-8">
            <div>
              <Eyebrow>Pick a time</Eyebrow>
              {BOOKING_URL ? (
                <Button href={BOOKING_URL}>Choose a time</Button>
              ) : (
                <Confirm note="booking link for the free 30-minute call" />
              )}
            </div>
            <div>
              <Eyebrow>Or email us</Eyebrow>
              <p className="text-lg">
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </p>
              <div className="mt-3">
                <Confirm note="which phone number goes on the site" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <div className="mt-6">
              <AjaxForm
                endpoint="/api/contact"
                analyticsName="contact"
                submitLabel="Send message"
                success={
                  <>
                    <p className="font-heading text-xl font-bold">Thank you. We&apos;ve got your message.</p>
                    <p className="mt-2">We&apos;ll reply by email.</p>
                  </>
                }
              >
                <Field label="Name" name="name" required autoComplete="name" />
                <Field label="Email" name="email" type="email" required autoComplete="email" />
                <Field label="Company" name="company" autoComplete="organization" />
                <Field label="Message" name="message" textarea required hint="Where you are with the UK, and what you'd like to talk about." />
                <p className="text-sm text-slate">
                  We use these details only to reply to you. See our{" "}
                  <Link href="/privacy" className="link">
                    privacy notice
                  </Link>
                  .
                </p>
              </AjaxForm>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
