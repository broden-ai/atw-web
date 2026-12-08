"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the site-wide "Book a call" band on pages that are already the booking step. */
const NO_BAND = ["/contact"];

export function CtaBandGate({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (NO_BAND.includes(path)) return null;
  return <>{children}</>;
}
