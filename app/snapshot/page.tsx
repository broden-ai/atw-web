import type { Metadata } from "next";
import { Container, Section, Eyebrow, H2, Confirm, Button } from "@/components/ui";
import { SnapshotForm } from "@/components/SnapshotForm";
import { BOOK_HREF } from "@/content/site";
import { MC_HERO, MC_INTRO, MC_CHECKS, MC_GETS, MC_EXAMPLE, MC_STEPS } from "@/content/market-check";

export const metadata: Metadata = {
  title: "Free UK Snapshot",
  description: "A free UK Snapshot: what UK buyers and AI assistants find when they look up your firm, side by side with Ireland.",
};

export default function Snapshot() {
  return (
    <>
      <section className="bg-forest py-14 text-forest-pale md:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14">
          <div className="lg:pt-6">
            <Eyebrow onDark>Free UK Snapshot</Eyebrow>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] text-paper md:text-[3.25rem]">{MC_HERO.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{MC_HERO.standfirst}</p>
            <ul className="mt-10 space-y-6">
              {MC_HERO.highlights.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-forest-pale" />
                  <div>
                    <p className="font-heading text-lg font-bold text-paper">{h.title}</p>
                    <p className="mt-1">{h.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div id="request" className="scroll-mt-6 rounded-2xl bg-white p-6 text-body shadow-xl md:p-8">
            <h2 className="text-2xl font-bold text-ink">Request your free Snapshot</h2>
            <p className="mt-1 text-slate">Three quick steps. We review each request before anything is sent.</p>
            <div className="mt-6">
              <SnapshotForm bookHref={BOOK_HREF} />
            </div>
          </div>
        </Container>
      </section>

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
              <Confirm note="how long a Snapshot takes to arrive" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <Eyebrow>What a recent Snapshot found</Eyebrow>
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

      <Section tone="white">
        <Eyebrow>How it works</Eyebrow>
        <ol className="mt-4 grid gap-5 md:grid-cols-4">
          {MC_STEPS.map((s, i) => (
            <li key={s} className="flex gap-3 text-lg">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-paper">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <a href="#request" className="link font-semibold">Request your free Snapshot</a>
        </p>
      </Section>

      <Section tone="paper">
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
