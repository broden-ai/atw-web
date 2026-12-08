import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, MaybeConfirm, Confirm } from "@/components/ui";
import { PROOF_INTRO, PROOF_STATS, CASES, TESTIMONIALS } from "@/content/copy";
import { showUnconfirmed } from "@/lib/confirm";

export const metadata: Metadata = {
  title: "Proof",
  description: "What Patrick Lynch and JP Murphy have built before: UK launches, new markets and pipeline.",
};

export default function Proof() {
  const preview = showUnconfirmed();
  const stats = PROOF_STATS.filter((s) => preview || !s.confirm);
  const cases = CASES.filter((c) => preview || !c.confirm);
  const featured = cases.filter((c) => c.headline);
  const more = cases.filter((c) => !c.headline);
  const testimonials = TESTIMONIALS.filter((t) => preview || !t.confirm);

  return (
    <>
      <PageHero eyebrow="Proof" title="We've done this before.">
        <p>{PROOF_INTRO}</p>
      </PageHero>

      {stats.length > 0 && (
        <section className="border-b border-stone bg-white py-10 md:py-12">
          <ul className="mx-auto grid w-full max-w-6xl gap-x-6 gap-y-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {stats.map((s) => (
              <li key={s.big}>
                <MaybeConfirm confirm={s.confirm}>
                  <div className="h-full border-l-4 border-forest py-3 pl-5">
                    <p className="font-heading text-4xl font-extrabold text-forest md:text-[2.75rem]">{s.big}</p>
                    <p className="mt-1">{s.line}</p>
                  </div>
                </MaybeConfirm>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Section tone="paper">
        <Eyebrow>Case stories</Eyebrow>
        <H2>What we did, and what it delivered.</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {featured.map((c) => (
            <li key={c.client}>
              <MaybeConfirm confirm={c.confirm}>
                <article className="flex h-full flex-col rounded-2xl border border-stone bg-white p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{c.client}</p>
                      <h3 className="mt-1 text-2xl font-bold leading-snug">{c.title}</h3>
                    </div>
                    <p className="shrink-0 font-heading text-3xl font-extrabold text-forest">{c.headline}</p>
                  </div>
                  <p className="mt-4">{c.action}</p>
                  {c.result && (
                    <p className="mt-4 rounded-xl bg-forest-pale p-4 font-semibold text-forest-deep">{c.result}</p>
                  )}
                  <p className="mt-auto pt-5 text-sm text-slate">
                    Led by {c.who === "JP" ? "JP Murphy, sales" : "Patrick Lynch, marketing"}
                  </p>
                </article>
              </MaybeConfirm>
            </li>
          ))}
        </ul>
        {more.length > 0 && (
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {more.map((c) => (
              <li key={c.client}>
                <MaybeConfirm confirm={c.confirm}>
                  <div className="h-full rounded-2xl border border-stone bg-white p-6">
                    <p className="eyebrow">{c.client}</p>
                    <h3 className="mt-1 text-xl font-bold">{c.title}</h3>
                    <p className="mt-2">{c.action}</p>
                    {c.result && <p className="mt-3 font-semibold text-forest-deep">{c.result}</p>}
                  </div>
                </MaybeConfirm>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {testimonials.length > 0 && (
        <Section tone="white">
          <Eyebrow>In their words</Eyebrow>
          <H2>What clients and colleagues say.</H2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.who}>
                <MaybeConfirm confirm={t.confirm}>
                  <figure className="h-full rounded-2xl bg-paper p-7">
                    <span aria-hidden="true" className="block font-heading text-5xl leading-none text-forest">
                      &ldquo;
                    </span>
                    <blockquote className="mt-2 text-xl leading-relaxed text-ink">
                      {/^[a-z]/.test(t.quote) ? <>&hellip;{t.quote}</> : t.quote}
                    </blockquote>
                    <figcaption className="mt-5 border-t border-stone pt-4">
                      <span className="font-semibold text-ink">{t.who}</span>
                      <span className="block text-slate">{t.role}</span>
                    </figcaption>
                  </figure>
                </MaybeConfirm>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {preview && (
        <Section tone="paper">
          <Eyebrow>Sample report</Eyebrow>
          <H2>See a UK Snapshot.</H2>
          <div className="mt-6">
            <Confirm note="TEKenable report cleared for public linking">
              <p className="px-2">Link to the sample UK Snapshot (TEKenable) at snapshot.broden.ai/atw/tekenable-yqdewzrm.</p>
            </Confirm>
          </div>
        </Section>
      )}
    </>
  );
}
