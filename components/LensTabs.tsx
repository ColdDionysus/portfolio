"use client";

import { useRef } from "react";
import { useSiteData } from "./SiteDataContext";
import { useLens } from "./LensContext";
import { ScribbleUnderline } from "./Doodles";

export function LensTabs() {
  const { categories } = useSiteData();
  const { lens, setLens } = useLens();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (index + 1) % categories.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = categories.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const next = categories[nextIndex];
      setLens(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section aria-label="Filter by role type" className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-8">
      <h2 className="font-hand text-2xl sm:text-3xl text-ink text-center relative inline-block w-full">
        What role are you hiring for?
      </h2>
      <div className="flex justify-center">
        <ScribbleUnderline className="w-32 h-3 text-ink-soft -mt-1 mb-3" />
      </div>
      <div
        role="tablist"
        aria-label="Recruiter lens"
        className="flex gap-2 overflow-x-auto sm:flex-wrap sm:justify-center pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
      >
        {categories.map((category, index) => {
          const isActive = lens === category.id;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              type="button"
              id={`lens-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls="experience-section skills-section"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setLens(category.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={[
                "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm sm:text-base font-medium font-body transition-all duration-150",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                isActive
                  ? "bg-highlight border-ink text-ink shadow-sm -translate-y-0.5"
                  : "bg-paper border-ink-soft/30 text-ink-soft hover:border-ink-soft/60 hover:text-ink",
              ].join(" ")}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
