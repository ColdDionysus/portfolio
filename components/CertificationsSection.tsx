"use client";

import { useSiteData } from "./SiteDataContext";
import { useLens } from "./LensContext";
import { SectionHeading } from "./SectionHeading";
import { CompassBadge } from "./Doodles";

export function CertificationsSection() {
  const { certifications } = useSiteData();
  const { lens } = useLens();

  return (
    <section aria-label="Licences and certifications" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading doodle={<CompassBadge className="w-10 h-10" />}>Licences &amp; Certifications</SectionHeading>

      <ul className="flex flex-wrap gap-3">
        {certifications.map((cert) => {
          const isRelevant = cert.categories.includes(lens);
          return (
            <li
              key={cert.id}
              className={[
                "rounded-full border-2 px-4 py-2 text-sm font-body flex flex-col items-center text-center min-w-[9rem] transition-colors",
                isRelevant
                  ? "border-ink bg-highlight/40 text-ink"
                  : "border-ink-soft/25 text-ink-soft",
              ].join(" ")}
            >
              <span className="font-medium leading-tight">{cert.name}</span>
              {cert.detail && <span className="text-xs opacity-80 mt-0.5">{cert.detail}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
