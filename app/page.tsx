import Link from "next/link";
import { Container, Section, Eyebrow, H2, Button, MaybeConfirm } from "@/components/ui";
import { LogoTile } from "@/components/Logo";
import { showUnconfirmed } from "@/lib/confirm";
import { BOOK_HREF } from "@/content/site";
import {
  HOME,
  CHOICE,
  STEPS_SHORT,
  STEPS_NOTE,
  COST,
  PEOPLE_SHORT,
  TRACK_RECORD,
  KEY_GAP_FIGURE,
} from "@/content/copy";

export default function Home() {
  const track = TRACK_RECORD.filter((t) => showUnconfirmed() || !t.confirm);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-forest-pale">
        <Container className="relative grid items-center gap-10 py-20 md:grid-cols-[1.6fr_1fr] md:py-28">
          <div>
            <p className="eyebrow eyebrow-on-dark mb-4">UK growth for Irish B2B firms</p>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.04] text-paper sm:text-6xl md:text-[4.25rem]">
              {HOME.headline[0]}{" "}
              <span className="block">{HOME.headline[1]}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-paper/95">{HOME.standfirst}</p>
            <p className="mt-4 max-w-2xl">{HOME.forWho}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={BOOK_HREF} variant="onGreen">
                Book a free 30-minute call
              </Button>
              <Link href="/how-it-works" className="inline-flex min-h-11 items-center px-2 font-semibold text-paper underline underline-offset-4">
                How it works
              </Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex" aria-hidden="true">
            <LogoTile size={240} onGreen />
          </div>
        </Container>
      </section>

      {/* Opener */}
      <Section tone="paper" className="!py-14 md:!py-16">
        <p className="max-w-4xl font-heading text-2xl font-bold leading-snug text-ink md:text-[2rem]">{HOME.opener}</p>
      </Section>

      {/* The choice */}
      <Section tone="white">
        <Eyebrow>Three ways into the UK</Eyebrow>
        <H2>{CHOICE.title}</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {CHOICE.options.map((o) => (
            <li
              key={o.option}
              className={`rounded-2xl p-7 ${o.ours ? "bg-forest text-forest-pale" : "border border-stone bg-paper"}`}
            >
              <h3 className={`text-xl font-bold ${o.ours ? "text-paper" : ""}`}>{o.option}</h3>
              <p className="mt-3 text-lg">{o.line}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The gap, in one figure */}
      <Section tone="paper">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <p className="font-heading text-7xl font-extrabold text-harbour md:text-8xl">{KEY_GAP_FIGURE.figure}</p>
          <div>
            <p className="max-w-2xl text-xl text-ink">{KEY_GAP_FIGURE.line}</p>
            <p className="mt-3 text-sm text-slate">
              Source:{" "}
              <a className="link" href={KEY_GAP_FIGURE.url} rel="noopener" target="_blank">
                {KEY_GAP_FIGURE.source}
              </a>
              . <Link href="/why-the-uk" className="link">Why the UK, why now</Link>
            </p>
          </div>
        </div>
      </Section>

      {/* How it works, brief */}
      <Section tone="white">
        <Eyebrow>How it works</Eyebrow>
        <H2>Test first, then hire.</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {STEPS_SHORT.map((s, i) => (
            <li key={s.step} className="rounded-2xl border border-stone bg-paper p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest font-heading font-bold text-paper">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.step}</h3>
              <p className="eyebrow mt-1 !text-slate">{s.when}</p>
              <p className="mt-2">{s.outcome}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl">{STEPS_NOTE}</p>
        <p className="mt-4">
          <Link href="/how-it-works" className="cta-link">
            The full plan and price
          </Link>
        </p>
      </Section>

      {/* Cost */}
      <Section tone="paper">
        <Eyebrow>{COST.title}</Eyebrow>
        <H2 className="max-w-3xl">{COST.line}</H2>
        <div className="mt-10 space-y-6">
          <CostBar amount={COST.ours.amount} label={COST.ours.label} width="34%" green />
          <CostBar amount={COST.hire.amount} label={COST.hire.label} width="100%" />
        </div>
      </Section>

      {/* People */}
      <Section tone="white">
        <Eyebrow>Who we are</Eyebrow>
        <H2>Two senior Irish operators, both in London.</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {PEOPLE_SHORT.map((p) => (
            <li key={p.name} className="rounded-2xl border border-stone bg-paper p-7">
              <p className="eyebrow">{p.role}</p>
              <h3 className="mt-1 text-2xl font-bold">{p.name}</h3>
              <p className="mt-2 text-lg">{p.line}</p>
              <a href={p.linkedin} className="cta-link mt-4" target="_blank" rel="noopener">
                {p.name.split(" ")[0]} on LinkedIn
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/about" className="cta-link">
            About us
          </Link>
        </p>
      </Section>

      {/* Track record (hidden until the clients' permission is confirmed) */}
      {track.length > 0 && (
      <Section tone="paper">
        <Eyebrow>Track record</Eyebrow>
        <H2>It has been done before.</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {track.map((t) => (
            <li key={t.client}>
              <MaybeConfirm confirm={t.confirm}>
                <div className="h-full rounded-2xl bg-white p-7 shadow-[0_1px_0_#D9D5CC]">
                  <p className="font-heading text-4xl font-extrabold text-forest">{t.headline}</p>
                  <p className="eyebrow mt-3 !text-ink">{t.client}</p>
                  <p className="mt-2">{t.line}</p>
                </div>
              </MaybeConfirm>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/proof" className="cta-link">
            More proof
          </Link>
        </p>
      </Section>
      )}
    </>
  );
}

function CostBar({ amount, label, width, green = false }: { amount: string; label: string; width: string; green?: boolean }) {
  return (
    <div>
      <p className="mb-2 flex flex-wrap items-baseline gap-x-3">
        <span className="font-heading text-2xl font-extrabold text-ink">{amount}</span>
        <span className="text-slate">{label}</span>
      </p>
      <div className="h-5 w-full rounded-full bg-white">
        <div className={`h-5 rounded-full ${green ? "bg-forest" : "bg-stone"}`} style={{ width }} />
      </div>
    </div>
  );
}
