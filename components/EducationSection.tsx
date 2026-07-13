"use client";

import { useSiteData } from "./SiteDataContext";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  const { education } = useSiteData();

  return (
    <section aria-label="Education" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading>Education</SectionHeading>

      <ol className="relative border-l-2 border-dashed border-ink-soft/30 pl-6 space-y-6">
        {education.map((entry) => (
          <li key={entry.id} className="relative">
            <span className="absolute -left-[1.72rem] top-1 w-3 h-3 rounded-full bg-highlight border-2 border-ink" aria-hidden="true" />
            <h3 className="font-hand text-xl sm:text-2xl text-ink leading-tight">{entry.qualification}</h3>
            <p className="font-body text-sm text-ink-soft mt-0.5">
              {[entry.institution, entry.dates, entry.detail].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
