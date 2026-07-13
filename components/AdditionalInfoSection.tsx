"use client";

import { useSiteData } from "./SiteDataContext";
import { SectionHeading } from "./SectionHeading";

export function AdditionalInfoSection() {
  const { additionalInfo } = useSiteData();

  return (
    <section aria-label="Additional information" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading>Additional Info</SectionHeading>

      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 font-body text-sm sm:text-[15px] text-ink/90">
        {additionalInfo.map((info) => (
          <li key={info.id} className="flex gap-2">
            <span aria-hidden="true" className="text-ink-soft">
              ✓
            </span>
            <span>{info.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
