import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Eyebrow, H2, Confirm, Button } from "@/components/ui";
import { AjaxForm, Field } from "@/components/forms";
import { BOOK_HREF } from "@/content/site";
import { MC_HERO, MC_INTRO, MC_CHECKS, MC_GETS, MC_EXAMPLE, MC_STEPS } from "@/content/market-check";

export const metadata: Metadata = {
  title: "Free UK Market Check",
  description: "A free UK Market Check: what UK buyers and AI assistants find when they look up your firm, side by side with Ireland.",
};

export default function Snapshot() {
  return (
    <>
      <PageHero eyebrow="Free UK Market Check" title={MC_HERO.title}>
        <p>{MC_HERO.standfirst}</p>
        <p className="mt-6">
          <a href="#request" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-paper px-6 py-3 font-semibold text-forest hover:bg-white">
            Request your free Market Check <span aria-hidden="true">→</span>
          </a>
        </p>
      </PageHero>

      <Section tone="white">
        <p className="max-w-3xl font-heading text-2xl font-bold leading-snug text-ink">{MC_INTRO}</p>
        <div className="mt-12 space-y-12">
          <div>
            <Eyebrow>What we look at</Eyebrow>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MC_CHECKS.map((c) => (
                <li key={c.title} className="rounded-2xl border border-stone bg-paper p-6">
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <p className="mt-2">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>What you get</Eyebrow>
            <ul className="mt-4 grid gap-3 text-lg md:grid-cols-2">
              {MC_GETS.map((g) => (
                <li key={g} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-forest" />
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Confirm note="how long a Market Check takes to arrive" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <Eyebrow>What a recent check found</Eyebrow>
        <H2 className="max-w-3xl">Known at home. Barely seen across the water.</H2>
        <p className="mt-4 max-w-3xl text-lg">{MC_EXAMPLE.intro}</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-4">
          {MC_EXAMPLE.findings.map((f) => (
            <li key={f.big} className="rounded-2xl bg-white p-6 shadow-[0_1px_0_#D9D5CC]">
              <p className="font-heading text-4xl font-extrabold text-forest">{f.big}</p>
              <p className="mt-3">{f.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-lg">{MC_EXAMPLE.outro}</p>
        <div className="mt-6">
          <Confirm note="link to the full TEKenable report, once it is cleared for public use" />
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-[1.25fr_1fr]">
          <div id="request" className="scroll-mt-6 rounded-2xl border border-stone bg-white p-6 md:p-8">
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
              <Eyebrow>How it works</Eyebrow>
              <ol className="space-y-3 text-lg">
                {MC_STEPS.map((s, i) => (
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
