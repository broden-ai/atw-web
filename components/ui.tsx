import Link from "next/link";
import type { ReactNode } from "react";
import { BOOK_HREF, CTA } from "@/content/site";
import { showUnconfirmed } from "@/lib/confirm";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Tone = "paper" | "white" | "green";

const toneClass: Record<Tone, string> = {
  paper: "bg-paper",
  white: "bg-white",
  green: "bg-forest text-forest-pale",
};

export function Section({
  children,
  tone = "paper",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${toneClass[tone]} py-16 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <p className={`eyebrow mb-3 ${onDark ? "eyebrow-on-dark" : ""}`}>{children}</p>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-3xl font-bold leading-tight md:text-[2.375rem] ${className}`}>{children}</h2>;
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "onGreen" | "secondary";
}) {
  const styles = {
    primary: "bg-forest text-paper hover:bg-forest-deep",
    onGreen: "bg-paper text-forest hover:bg-white",
    secondary: "border-2 border-forest text-forest hover:bg-forest hover:text-paper",
  }[variant];
  const external = href.startsWith("http");
  const cls = `inline-flex min-h-11 items-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors ${styles}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener">
      {children} <span aria-hidden="true">→</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Interior page header: the green band with eyebrow, H1 and standfirst. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-forest py-16 text-forest-pale md:py-20">
      <Container>
        <Eyebrow onDark>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-paper md:text-[3.25rem]">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed md:text-xl">{children}</div>}
      </Container>
    </section>
  );
}

/** The one-pager footer, as a band before the site footer on every page. */
export function CtaBand() {
  return (
    <section className="border-t border-stone bg-forest-pale py-14 text-ink md:py-16">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-2xl font-bold text-ink md:text-3xl">{CTA.title}</p>
          <p className="mt-2 text-lg italic text-body">{CTA.line}</p>
        </div>
        <Button href={BOOK_HREF}>
          {CTA.button}
        </Button>
      </Container>
    </section>
  );
}

/**
 * Material the raw materials pack marks [confirm]. Shown with a dashed
 * outline and a note on previews; left out of production builds.
 */
export function Confirm({
  note,
  children,
  inline = false,
}: {
  note: string;
  children?: ReactNode;
  inline?: boolean;
}) {
  if (!showUnconfirmed()) return null;
  if (inline) {
    return (
      <span className="rounded border border-dashed border-[#b26a00] bg-[#fff6e5] px-1.5 text-[#6b3f00]">
        {children ?? <>[confirm: {note}]</>}
        {children && <span className="ml-1 text-xs font-semibold">[confirm: {note}]</span>}
      </span>
    );
  }
  return (
    <div className="relative rounded-xl border-2 border-dashed border-[#b26a00] bg-[#fff6e5]/60 p-1">
      <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6b3f00]">
        To confirm before launch: {note}
      </p>
      {children && <div className="p-2">{children}</div>}
    </div>
  );
}

/** Wraps something that may or may not need confirming. */
export function MaybeConfirm({ confirm, children }: { confirm?: string; children: ReactNode }) {
  return confirm ? <Confirm note={confirm}>{children}</Confirm> : <>{children}</>;
}
