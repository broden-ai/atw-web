import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Eyebrow, H2, Confirm, Button } from "@/components/ui";
import { AjaxForm, Field } from "@/components/forms";
import { BOOK_HREF } from "@/content/site";

export const metadata: Metadata = {
  title: "Free UK Market Check",
  description: "A free, outside-in look at how a UK buyer sees your firm today.",
};

export default function Snapshot() {
  return (
    <>
      <PageHero eyebrow="Free UK Market Check" title="See your firm the way a UK buyer does.">
        <p>A free, outside-in UK Market Check for Irish B2B firms, from Patrick Lynch and JP Murphy.</p>
        <div className="mt-4">
          <Confirm note="hero wording for this page (drafted, not in the pack)" />
        </div>
      </PageHero>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-stone bg-white p-6 md:p-8">
            <h2 className="text-2xl font-bold">Request your UK Market Check</h2>
            <p className="mt-2 text-slate">It takes about two minutes. We review each request before anything is sent.</p>
            <div className="mt-6">
              <AjaxForm
                endpoint="/api/snapshot"
                submitLabel="Request my UK Market Check"
                success={
                  <>
                    <p className="font-heading text-xl font-bold">Thank you. Your request is in.</p>
                    <p className="mt-2">
                      We&apos;ll review it and be in touch by email. If you&apos;d rather talk first,{" "}
                      <Link className="link" href={BOOK_HREF}>
                        book a free 30-minute call
                      </Link>
                      .
                    </p>
                  </>
                }
              >
                <fieldset className="space-y-5">
                  <legend className="eyebrow mb-1">About you</legend>
                  <Field label="First name" name="first_name" required autoComplete="given-name" />
                  <Field label="Work email" name="email" type="email" required autoComplete="email" />
                  <Field label="Company name" name="company" required autoComplete="organization" />
                  <Field label="Company website" name="website" required hint="Your main (Irish) website." autoComplete="url" />
                  <Field
                    label="Your LinkedIn profile"
                    name="linkedin_1"
                    type="url"
                    required
                    hint="For example https://www.linkedin.com/in/your-name"
                  />
                </fieldset>
                <fieldset className="space-y-5 border-t border-stone pt-6">
                  <legend className="eyebrow mb-1">About your UK plans</legend>
                  <Field label="What you sell" name="what_you_sell" textarea hint="In a sentence or two." />
                  <Field label="Who you most want to win in the UK" name="customer" textarea hint="The kind of customer, sector or role." />
                  <Field label="Where in the UK you want to win" name="where_to_win" hint="Regions, sectors or both." />
                  <Field label="Your main goal for the UK in the next 12 months" name="main_goal" />
                  <Field label="UK plans and timing" name="uk_plans" textarea hint="Hires, an office, funding, a trade mission: anything planned." />
                  <Field
                    label="Other senior colleagues on LinkedIn"
                    name="linkedin_2"
                    type="url"
                    hint="Up to three more profiles: your CEO, sales or marketing lead."
                  />
                  <input
                    name="linkedin_3"
                    type="url"
                    aria-label="Another LinkedIn profile (optional)"
                    className="block min-h-11 w-full rounded-lg border-2 border-slate/40 bg-white px-3 py-2 text-ink"
                  />
                  <input
                    name="linkedin_4"
                    type="url"
                    aria-label="Another LinkedIn profile (optional)"
                    className="block min-h-11 w-full rounded-lg border-2 border-slate/40 bg-white px-3 py-2 text-ink"
                  />
                </fieldset>
                <p className="text-sm text-slate">
                  We use these details only to prepare your UK Market Check and contact you about it. See our{" "}
                  <Link href="/privacy" className="link">
                    privacy notice
                  </Link>
                  .
                </p>
              </AjaxForm>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <Eyebrow>What we look at</Eyebrow>
              <Confirm note="the checks a UK Market Check covers, taken from the TEKenable reference report" />
            </div>
            <div>
              <Eyebrow>What you get</Eyebrow>
              <Confirm note="a public sample report and how long a Market Check takes" />
            </div>
            <div>
              <Eyebrow>How it works</Eyebrow>
              <ol className="space-y-3 text-lg">
                {[
                  "You send the form.",
                  "We build your UK Market Check.",
                  "We send it to you.",
                  "If it's useful, we talk it through on a free 30-minute call.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-paper">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <H2>Rather talk first?</H2>
        <p className="mt-3 max-w-2xl text-lg">
          The UK Readiness Review is a free 30-minute call with both of us. We&apos;ll tell you plainly whether the UK is
          right for you now.
        </p>
        <div className="mt-6">
          <Button href={BOOK_HREF}>Book a call</Button>
        </div>
      </Section>
    </>
  );
}
