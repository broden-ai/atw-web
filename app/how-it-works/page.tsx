import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, Button, Confirm } from "@/components/ui";
import { BOOK_HREF } from "@/content/site";
import { HOW, FUNNEL, STEPS_FULL, STEPS_NOTE, PRICE, NOT_REPLACE, DIFFERENTIATOR, COST } from "@/content/copy";

export const metadata: Metadata = {
  title: "How it works",
  description: "Six months, two senior operators, one UK commercial engine, then a handover.",
};

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title={HOW.intro} />

      <Section tone="paper">
        <p className="max-w-3xl text-xl leading-relaxed text-ink">{HOW.proposition}</p>
      </Section>

      <Section tone="white">
        <Eyebrow>One funnel, two owners</Eyebrow>
        <H2>Patrick gets you known and shortlisted. JP turns that into revenue and a team.</H2>
        <ol className="mt-10 space-y-3">
          {FUNNEL.map((f, i) => (
            <li
              key={f.stage}
              className="grid gap-4 rounded-2xl border border-stone bg-paper p-6 md:grid-cols-[14rem_1fr_7rem] md:items-center"
              style={{ marginInline: `${i * 2}%` }}
            >
              <div>
                <h3 className="text-xl font-bold">{f.stage}</h3>
                <p className="text-slate">{f.job}</p>
              </div>
              <p>{f.gets}</p>
              <p className="md:text-right">
                <span className="inline-block rounded-full bg-forest px-3 py-1 text-sm font-semibold text-paper">
                  {f.owner}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper">
        <Eyebrow>The path</Eyebrow>
        <H2>Five steps, and you can stop after any of them.</H2>
        <ol className="mt-10 space-y-8">
          {STEPS_FULL.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-heading text-lg font-bold text-paper">
                {i + 1}
              </span>
              <div className="max-w-2xl pt-1">
                <h3 className="text-2xl font-bold">{s.title}</h3>
                {s.when && <p className="eyebrow mt-1 !text-slate">{s.when}</p>}
                <p className="mt-2 text-lg">{s.body}</p>
                {s.confirm && (
                  <div className="mt-3">
                    <Confirm note={s.confirm}>
                      <p className="px-2">Price: about £2k.</p>
                    </Confirm>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl">{STEPS_NOTE}</p>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Price</Eyebrow>
            <H2>{PRICE.total}</H2>
            <p className="mt-5 text-lg">{PRICE.rate}</p>
            <p className="mt-3 text-lg">{PRICE.check}</p>
            <p className="mt-6 rounded-2xl bg-paper p-5">
              <strong className="text-ink">Compare:</strong> about £136k–£141k for one senior UK hire in year one. {COST.line}
            </p>
          </div>
          <div>
            <Eyebrow>Our promise</Eyebrow>
            <H2>Qualified meetings by month 3.</H2>
            <p className="mt-5 text-lg">{PRICE.promise}</p>
            <h3 className="mt-8 text-xl font-bold">What it doesn&apos;t replace</h3>
            <p className="mt-2 text-lg">{NOT_REPLACE}</p>
            <h3 className="mt-8 text-xl font-bold">No lock-in</h3>
            <p className="mt-2 text-lg">{DIFFERENTIATOR}</p>
          </div>
        </div>
        <div className="mt-12">
          <Button href={BOOK_HREF}>Start with the free UK Readiness Review</Button>
        </div>
      </Section>
    </>
  );
}
