import type { Metadata } from "next";
import { PageHero, Section, Eyebrow, H2, Confirm, MaybeConfirm } from "@/components/ui";
import { ABOUT, PATRICK, JP, TESTIMONIALS } from "@/content/copy";
import { CaseGrid, Quote } from "@/components/Proof";

export const metadata: Metadata = {
  title: "About",
  description: "Patrick Lynch and JP Murphy: two Irish operators who have built commercial teams in London.",
};

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title={ABOUT.intro} />

      <Section tone="paper">
        <p className="max-w-3xl text-xl leading-relaxed text-ink">{ABOUT.aboutText}</p>
      </Section>

      <Section tone="white">
        <div className="grid gap-8 md:grid-cols-2">
          <Person
            name={PATRICK.name}
            role={PATRICK.role}
            photoConfirm={PATRICK.photoConfirm}
            bullets={PATRICK.bullets}
            linkedin={<a href={PATRICK.linkedin} className="cta-link" target="_blank" rel="noopener">Patrick on LinkedIn</a>}
          />
          <Person
            name={JP.name}
            role={JP.role}
            photoConfirm={JP.photoConfirm}
            bullets={JP.bullets}
            extra={<Confirm note={JP.bioConfirm} />}
            linkedin={<a href={JP.linkedin} className="cta-link" target="_blank" rel="noopener">JP on LinkedIn</a>}
          />
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Why we work together</Eyebrow>
            <H2>Both directions across a border.</H2>
            <p className="mt-5 text-lg">{ABOUT.together}</p>
          </div>
          <blockquote className="self-center border-l-4 border-forest pl-6 font-heading text-2xl font-bold leading-snug text-ink">
            {ABOUT.irish}
          </blockquote>
        </div>
      </Section>

      <Section tone="white" id="work">
        <Eyebrow>Selected work</Eyebrow>
        <H2>What we did, and what it delivered.</H2>
        <CaseGrid />
      </Section>

      <Section tone="paper">
        <Eyebrow>In their words</Eyebrow>
        <H2>What clients and colleagues say.</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <li key={t.who}>
              <Quote t={t} tone="white" />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function Person({
  name,
  role,
  photoConfirm,
  bullets,
  extra,
  linkedin,
}: {
  name: string;
  role: string;
  photoConfirm: string;
  bullets: { text: string; confirm?: string }[];
  extra?: React.ReactNode;
  linkedin?: React.ReactNode;
}) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone bg-paper p-7">
      <div className="flex items-center gap-5">
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-forest font-heading text-2xl font-extrabold text-paper"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div>
          <p className="eyebrow">{role}</p>
          <h2 className="text-3xl font-bold">{name}</h2>
        </div>
      </div>
      <div className="mt-3">
        <Confirm note={photoConfirm} />
      </div>
      <ul className="mt-5 space-y-3">
        {bullets.map((b) => (
          <li key={b.text}>
            <MaybeConfirm confirm={b.confirm}>
              <p className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-forest" />
                {b.text}
              </p>
            </MaybeConfirm>
          </li>
        ))}
      </ul>
      {extra && <div className="mt-4">{extra}</div>}
      {linkedin && <div className="mt-auto pt-5">{linkedin}</div>}
    </article>
  );
}
