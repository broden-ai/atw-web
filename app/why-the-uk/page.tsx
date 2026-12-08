import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, Button } from "@/components/ui";
import { BOOK_HREF } from "@/content/site";
import { WHY, FIGURES, FIGURES_NOTE, FIT } from "@/content/copy";

export const metadata: Metadata = {
  title: "Why the UK, why now",
  description: "Irish firms are committed to the UK. The gap is structural, not a question of talent.",
};

export default function WhyTheUk() {
  return (
    <>
      <PageHero eyebrow="Why the UK, why now" title="You've already committed to the UK. The gap is how the market was built.">
        <p>{WHY.intro}</p>
      </PageHero>

      <Section tone="paper">
        <Eyebrow>The argument for your board</Eyebrow>
        <H2>Four reasons, with the numbers.</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {WHY.arguments.map((a, i) => (
            <li key={a.title} className="rounded-2xl border border-stone bg-white p-7">
              <p className="eyebrow">
                {i + 1}. {a.title}
              </p>
              <p className="mt-3 font-heading text-5xl font-extrabold text-forest">{a.big}</p>
              <p className="mt-3 text-lg">{a.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <Eyebrow>Ireland and the UK, side by side</Eyebrow>
        <H2>The UK market is a different scale.</H2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Paired
            title="Large enterprises"
            ie={{ value: 779, label: "about 779" }}
            uk={{ value: 8335, label: "8,335" }}
          />
          <Paired
            title="Annual adspend"
            ie={{ value: 1.59, label: "€1.59bn" }}
            uk={{ value: 46.7, label: "£46.7bn" }}
            note="Different currencies; the ratio is about 27x."
          />
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>What travels</Eyebrow>
            <p className="font-heading text-2xl font-bold leading-snug text-ink">{WHY.reuse}</p>
            <p className="mt-3 text-slate">{WHY.reuseNote}</p>
          </div>
          <div>
            <Eyebrow>And after the UK</Eyebrow>
            <p className="font-heading text-2xl font-bold leading-snug text-ink">{WHY.springboard}</p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <Eyebrow>Is this you?</Eyebrow>
        <H2>Who we work with</H2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="text-lg">
            <p>{FIT.profile}</p>
            <p className="mt-4">
              <strong className="text-ink">Sectors:</strong> {FIT.sectors}
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Moments when firms are ready</h3>
            <ul className="mt-3 space-y-2 text-lg">
              {FIT.moments.map((m) => (
                <li key={m} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-forest" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10">
          <Button href={BOOK_HREF}>Talk it through with us</Button>
        </div>
      </Section>

      <Section tone="paper">
        <Eyebrow>Sources</Eyebrow>
        <H2>Key figures</H2>
        <ul className="mt-8 divide-y divide-stone border-y border-stone">
          {FIGURES.map((f) => (
            <li key={f.figure} className="grid gap-2 py-4 md:grid-cols-[1.4fr_1fr]">
              <p className="text-ink">{f.figure}</p>
              <p className="text-sm">
                {f.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && "; "}
                    <a className="link" href={s.url} target="_blank" rel="noopener">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate">{FIGURES_NOTE}</p>
      </Section>
    </>
  );
}

/** Paired bars: Ireland in forest green, the UK in harbour blue (brand rule). */
function Paired({
  title,
  ie,
  uk,
  note,
}: {
  title: string;
  ie: { value: number; label: string };
  uk: { value: number; label: string };
  note?: string;
}) {
  const max = Math.max(ie.value, uk.value);
  return (
    <figure>
      <figcaption className="mb-4 text-xl font-bold text-ink">{title}</figcaption>
      {[
        { name: "Ireland", d: ie, color: "bg-forest" },
        { name: "UK", d: uk, color: "bg-harbour" },
      ].map((row) => (
        <div key={row.name} className="mb-3 grid grid-cols-[5rem_1fr] items-center gap-3">
          <span className="font-semibold text-ink">{row.name}</span>
          <div className="flex items-center gap-3">
            <div
              className={`h-8 rounded-md ${row.color}`}
              style={{ width: `${Math.max((row.d.value / max) * 80, 2)}%` }}
            />
            <span className="whitespace-nowrap font-semibold text-ink">{row.d.label}</span>
          </div>
        </div>
      ))}
      {note && <p className="mt-2 text-sm text-slate">{note}</p>}
    </figure>
  );
}
