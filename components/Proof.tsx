import { CASES, TESTIMONIALS } from "@/content/copy";

type Testimonial = (typeof TESTIMONIALS)[number];

export function Quote({ t, tone = "paper" }: { t: Testimonial; tone?: "paper" | "white" }) {
  return (
    <figure className={`h-full rounded-2xl p-7 ${tone === "paper" ? "bg-paper" : "bg-white"}`}>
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
  );
}

export function quoteBy(name: string) {
  return TESTIMONIALS.find((t) => t.who === name);
}

/** Case stories: results-led cards first, then shorter ones. */
export function CaseGrid() {
  const featured = CASES.filter((c) => c.headline);
  const more = CASES.filter((c) => !c.headline);
  return (
    <>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {featured.map((c) => (
          <li key={c.client}>
            <article className="flex h-full flex-col rounded-2xl border border-stone bg-white p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{c.client}</p>
                  <h3 className="mt-1 text-2xl font-bold leading-snug">{c.title}</h3>
                </div>
                <p className="shrink-0 font-heading text-3xl font-extrabold text-forest">{c.headline}</p>
              </div>
              <p className="mt-4">{c.action}</p>
              {c.result && <p className="mt-4 rounded-xl bg-forest-pale p-4 font-semibold text-forest-deep">{c.result}</p>}
              <p className="mt-auto pt-5 text-sm text-slate">
                Led by {c.who === "JP" ? "JP Murphy, sales" : "Patrick Lynch, marketing"}
              </p>
            </article>
          </li>
        ))}
      </ul>
      {more.length > 0 && (
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {more.map((c) => (
            <li key={c.client} className="h-full rounded-2xl border border-stone bg-white p-6">
              <p className="eyebrow">{c.client}</p>
              <h3 className="mt-1 text-xl font-bold">{c.title}</h3>
              <p className="mt-2">{c.action}</p>
              {c.result && <p className="mt-3 font-semibold text-forest-deep">{c.result}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
