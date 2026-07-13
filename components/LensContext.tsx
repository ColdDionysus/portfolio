"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface LensContextValue {
  lens: string;
  setLens: (category: string) => void;
}

const LensContext = createContext<LensContextValue | null>(null);

export function LensProvider({ defaultLens, children }: { defaultLens: string; children: ReactNode }) {
  const [lens, setLens] = useState<string>(defaultLens);
  const value = useMemo(() => ({ lens, setLens }), [lens]);
  return <LensContext.Provider value={value}>{children}</LensContext.Provider>;
}

export function useLens(): LensContextValue {
  const ctx = useContext(LensContext);
  if (!ctx) {
    throw new Error("useLens must be used within a LensProvider");
  }
  return ctx;
}
