import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, Button } from "@/components/ui";
import { BOOK_HREF } from "@/content/site";
import { quoteBy } from "@/components/Proof";
import { HOW, FUNNEL, STEPS_FULL, STEPS_NOTE, PRICE, NOT_REPLACE, DIFFERENTIATOR, COST } from "@/content/copy";

export const metadata: Metadata = {
  title: "How it works",
  description: "Six months, two senior operators, one UK commercial engine, then a handover.",
};

/* Funnel band widths narrow by this many % per side, per stage. */
const STEP_IN = 7;

const OWNERS = [
  { name: "Patrick Lynch", role: "Marketing", stages: "Awareness and consideration" },
  { name: "JP Murphy", role: "Sales", stages: "Conversion and capability" },
];

const STEP_TAGS: Record<number, string> = { 0: "Free", 1: "Fixed fee" };
const STEP_WHEN: Record<number, string> = { 0: "30 minutes" };

function Tick() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-forest">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="#F6F4EF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HowItWorks() {
  const commitments = [
    { title: "Less than one senior hire", body: COST.line },
    { title: "Fixed scope, front-loaded", body: PRICE.rate },
    { title: "A real exit after the check", body: PRICE.check },
    { title: "No lock-in", body: DIFFERENTIATOR },
  ];

  return (
    <>
      <PageHero eyebrow="How it works" title={HOW.intro} />

      <Section tone="paper">
        <p className="max-w-3xl text-xl leading-relaxed text-ink">{HOW.proposition}</p>
      </Section>

      {/* ---------- One funnel, two owners ---------- */}
      <Section tone="white">
        <Eyebrow>One funnel, two owners</Eyebrow>
        <H2 className="max-w-3xl">Patrick gets you known and shortlisted. JP turns that into revenue and a team.</H2>

        <div className="mt-12 grid gap-x-10 lg:grid-cols-[minmax(0,22rem)_1fr_12rem]">
          {FUNNEL.map((f, i) => {
            const top = i * STEP_IN;
            const bottom = (i + 1) * STEP_IN;
            const isPatrick = i < 2;
            return (
              <div key={f.stage} className="contents">
                <div
                  className={`mt-6 flex min-h-24 items-center justify-center px-10 text-center lg:mt-0 lg:min-h-28 ${
                    isPatrick ? "bg-forest-deep" : "bg-forest"
                  } ${i > 0 ? "lg:border-t-4 lg:border-white" : ""}`}
                  style={{ clipPath: `polygon(${top}% 0, ${100 - top}% 0, ${100 - bottom}% 100%, ${bottom}% 100%)` }}
                >
                  <span className="font-heading text-xl font-bold text-paper">{f.stage}</span>
                </div>
                <div className={`flex flex-col justify-center py-4 lg:border-stone lg:py-0 ${i > 0 ? "lg:border-t" : ""}`}>
                  <p className="font-heading text-lg font-bold text-ink">{f.job}</p>
                  <p className="mt-1">{f.gets}</p>
                  <p className="eyebrow mt-2 lg:hidden">{isPatrick ? "Patrick, marketing" : "JP, sales"}</p>
                </div>
                {i % 2 === 0 && (
                  <div className="row-span-2 hidden items-center lg:flex">
                    <div className={`border-l-4 py-6 pl-5 ${isPatrick ? "border-forest-deep" : "border-forest"}`}>
                      <p className="eyebrow">{OWNERS[i / 2].role}</p>
                      <p className="mt-1 font-heading text-xl font-bold text-ink">{OWNERS[i / 2].name}</p>
                      <p className="mt-1 text-sm text-slate">{OWNERS[i / 2].stages}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            { label: "Marketing in practice", big: "+20%", line: "UK revenue growth for Let's Talk Talent, then 3 clients in the UAE in nine months.", quote: quoteBy("Craig Howells") },
            { label: "Sales in practice", big: "£2.2m", line: "UK pipeline for CARMA in five months, tested before the firm committed. First deal closed.", quote: undefined },
          ].map((p) => (
            <div key={p.label} className="flex flex-col rounded-2xl bg-paper p-7">
              <p className="eyebrow">{p.label}</p>
              <p className="mt-2 font-heading text-4xl font-extrabold text-forest">{p.big}</p>
              <p className="mt-2 text-lg">{p.line}</p>
              {p.quote ? (
                <blockquote className="mt-5 border-l-4 border-forest pl-4 italic text-ink">
                  &ldquo;&hellip;{p.quote.quote}&rdquo;
                  <span className="mt-1 block text-sm not-italic text-slate">{p.quote.who}, {p.quote.role}</span>
                </blockquote>
              ) : (
                <p className="mt-5 border-l-4 border-forest pl-4 text-ink">
                  JP also launched Streem, an Australian platform, in the UK from zero, winning Schroders, AutoTrader and Chelsea FC.
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- The path ---------- */}
      <Section tone="paper">
        <Eyebrow>The path</Eyebrow>
        <H2 className="max-w-3xl">Five steps, and you can stop after any of them.</H2>

        <ol className="relative mt-12 grid gap-8 lg:grid-cols-5 lg:gap-5">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-0.5 bg-forest/25 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto"
          />
          {STEPS_FULL.map((s, i) => {
            const when = s.when ?? STEP_WHEN[i];
            const tag = STEP_TAGS[i];
            const last = i === STEPS_FULL.length - 1;
            return (
              <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-5 lg:flex lg:flex-col lg:gap-0">
                <span
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-heading text-lg font-bold lg:mx-auto ${
                    last ? "border-2 border-forest bg-paper text-forest" : "bg-forest text-paper"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="flex flex-1 flex-col rounded-2xl border border-stone bg-white p-5 lg:mt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {when && <p className="eyebrow !mb-0 !text-slate">{when}</p>}
                    {tag && (
                      <span className="rounded-full bg-forest-pale px-2.5 py-0.5 text-xs font-semibold text-forest-deep">{tag}</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-bold leading-snug">{s.title}</h3>
                  <p className="mt-2 mb-4 text-[0.95rem] leading-relaxed">{s.body}</p>
                  {!last && (
                    <p className="mt-auto flex items-center gap-2 border-t border-stone pt-3 text-sm font-semibold text-forest">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full border-2 border-forest" />
                      Review: go on or stop
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-10 max-w-3xl text-lg">{STEPS_NOTE}</p>
      </Section>

      {/* ---------- Promise and terms ---------- */}
      <Section tone="white">
        <Eyebrow>What you can count on</Eyebrow>
        <H2 className="max-w-3xl">A clear promise, a fixed scope and a planned exit.</H2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col rounded-2xl bg-forest-deep p-8 text-forest-pale md:p-10">
            <p className="eyebrow !text-forest-pale">Our promise</p>
            <p className="mt-4 font-heading text-4xl font-extrabold leading-tight text-paper md:text-5xl">
              Qualified UK sales meetings by month 3.
            </p>
            <p className="mt-5 text-lg leading-relaxed">{PRICE.promise}</p>
            <div className="mt-auto pt-8">
              <p className="border-t border-forest-pale/25 pt-5 text-sm leading-relaxed">
                <strong className="text-paper">What it doesn&apos;t replace.</strong> {NOT_REPLACE}
              </p>
            </div>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2">
            {commitments.map((c) => (
              <li key={c.title} className="flex gap-3 rounded-2xl border border-stone bg-paper p-6">
                <Tick />
                <div>
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <p className="mt-1.5">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-stone p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <p className="max-w-xl text-lg">
            <strong className="text-ink">Price.</strong> We&apos;ll take you through it on the free 30-minute UK
            Readiness Review call, once we know what you need.
          </p>
          <Button href={BOOK_HREF}>Book the free Readiness Review</Button>
        </div>
      </Section>
    </>
  );
}
