"use client";

import { useSiteData } from "./SiteDataContext";
import { useLens } from "./LensContext";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  const { skillGroups } = useSiteData();
  const { lens } = useLens();

  const ordered = [
    ...skillGroups.filter((g) => g.category === lens),
    ...skillGroups.filter((g) => g.category !== lens),
  ];

  return (
    <section id="skills-section" aria-label="Skills" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading>Skills</SectionHeading>

      <div className="space-y-5">
        {ordered.map((group) => {
          const isRelevant = group.category === lens;
          return (
            <div key={group.id}>
              <h3
                className={[
                  "font-hand text-xl sm:text-2xl mb-2",
                  isRelevant ? "text-ink" : "text-ink-soft",
                ].join(" ")}
              >
                {isRelevant ? <span className="ink-highlight">{group.title}</span> : group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={[
                      "rounded-md border px-3 py-1 text-sm font-body",
                      isRelevant
                        ? "border-ink-soft/40 bg-paper-soft text-ink"
                        : "border-ink-soft/15 text-ink-soft/80",
                    ].join(" ")}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
