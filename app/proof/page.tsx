import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, MaybeConfirm, Confirm } from "@/components/ui";
import { PROOF_INTRO, CASES, TESTIMONIALS } from "@/content/copy";
import { showUnconfirmed } from "@/lib/confirm";

export const metadata: Metadata = {
  title: "Proof",
  description: "What Patrick Lynch and JP Murphy have built before: UK launches, new markets and pipeline.",
};

export default function Proof() {
  const preview = showUnconfirmed();
  const testimonials = TESTIMONIALS.filter((t) => preview || !t.confirm);
  return (
    <>
      <PageHero eyebrow="Proof" title="It has been done before.">
        <p>{PROOF_INTRO}</p>
      </PageHero>

      <Section tone="paper">
        <Eyebrow>Case stories</Eyebrow>
        <H2>What we did, and what happened.</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {CASES.map((c) => (
            <li key={c.title}>
              <MaybeConfirm confirm={c.confirm}>
                <article className="h-full rounded-2xl border border-stone bg-white p-7">
                  <p className="eyebrow">{c.who === "JP" ? "JP Murphy, sales" : "Patrick Lynch, marketing"}</p>
                  <h3 className="mt-2 text-2xl font-bold">{c.title}</h3>
                  <p className="mt-4">
                    <strong className="text-ink">What we did:</strong> {c.action}
                  </p>
                  {c.result && (
                    <p className="mt-3">
                      <strong className="text-ink">Result:</strong> {c.result}
                    </p>
                  )}
                </article>
              </MaybeConfirm>
            </li>
          ))}
        </ul>
      </Section>

      {testimonials.length > 0 && (
      <Section tone="white">
        <Eyebrow>In their words</Eyebrow>
        <H2>What clients and colleagues say</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.who}>
              <MaybeConfirm confirm={t.confirm}>
                <figure className="h-full rounded-2xl bg-paper p-7">
                  <blockquote className="text-xl leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-4">
                    <span className="font-semibold text-ink">{t.who}</span>
                    <span className="block text-slate">{t.role}</span>
                  </figcaption>
                </figure>
              </MaybeConfirm>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Confirm note="a one-line UAE quote from Jo Taylor or Craig Howells" />
        </div>
      </Section>
      )}

      {preview && (
      <Section tone="paper">
        <Eyebrow>Sample report</Eyebrow>
        <H2>See a UK Market Check</H2>
        <div className="mt-6">
          <Confirm note="TEKenable report cleared for public linking">
            <p className="px-2">
              Link to the sample UK Market Check (TEKenable) at snapshot.broden.ai/atw/tekenable-yqdewzrm.
            </p>
          </Confirm>
        </div>
      </Section>
      )}
    </>
  );
}
