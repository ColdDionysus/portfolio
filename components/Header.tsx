"use client";

import { useSiteData } from "./SiteDataContext";
import { CircuitSquiggle } from "./Doodles";

export function Header() {
  const { personal } = useSiteData();

  return (
    <header className="relative mx-auto w-full max-w-3xl px-4 pt-10 sm:pt-14 pb-2">
      <CircuitSquiggle className="hidden sm:block absolute -top-2 right-2 w-20 h-14 text-ink-soft/40" />
      <h1 className="font-hand text-5xl sm:text-6xl text-ink leading-tight">{personal.name}</h1>
    </header>
  );
}
