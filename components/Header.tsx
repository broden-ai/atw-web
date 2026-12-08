"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, BOOK_HREF } from "@/content/site";
import { Lockup } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="border-b border-stone bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" aria-label="Across the Water home">
          <Lockup />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
                      active ? "text-forest underline decoration-2 underline-offset-8" : "text-ink hover:text-forest"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="ml-3">
              <Link
                href={BOOK_HREF}
                className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 py-2.5 font-semibold text-paper hover:bg-forest-deep"
              >
                Book a call
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-forest px-4 font-semibold text-forest lg:hidden"
        >
          Menu <span aria-hidden="true">{open ? "▲" : "▼"}</span>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Primary" className={`${open ? "block" : "hidden"} border-t border-stone lg:hidden`}>
        <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
          {NAV.map((item) => (
            <li key={item.href} className="border-b border-stone last:border-0">
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block py-3.5 font-semibold text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="py-4">
            <Link
              href={BOOK_HREF}
              className="inline-flex min-h-11 items-center rounded-lg bg-forest px-5 py-2.5 font-semibold text-paper"
            >
              Book a call
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
