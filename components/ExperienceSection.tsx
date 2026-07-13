"use client";

import { useSiteData } from "./SiteDataContext";
import { useLens } from "./LensContext";
import { SectionHeading } from "./SectionHeading";
import { CVDownloadButton } from "./CVDownloadButton";
import { StarBurst } from "./Doodles";
import { categoryLabel } from "@/lib/categoryLabel";

const TILTS = ["tilt-1", "tilt-2", "tilt-3", "tilt-4"];

export function ExperienceSection() {
  const { experience, categories } = useSiteData();
  const { lens } = useLens();

  const matched = experience.filter((e) => e.category === lens);
  const rest = experience.filter((e) => e.category !== lens);

  return (
    <section id="experience-section" aria-label="Experience" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading>Experience</SectionHeading>

      <div className="space-y-6">
        {matched.map((entry, i) => (
          <article
            key={entry.id}
            className={`paper-card relative rounded-lg border border-ink-soft/15 p-5 sm:p-6 ${TILTS[i % TILTS.length]}`}
          >
            <StarBurst className="absolute -top-2.5 -left-2.5 w-5 h-5 text-highlight-strong" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-hand text-2xl sm:text-[1.7rem] text-ink leading-tight">
                <span className="ink-highlight">{entry.role}</span>
              </h3>
              <span className="text-sm text-ink-soft font-body">{entry.dates}</span>
            </div>
            <p className="font-body text-sm sm:text-base text-ink-soft italic mt-0.5">{entry.employer}</p>

            {entry.isPlaceholder ? (
              <p className="mt-3 text-sm text-ink-soft font-body italic">
                Experience details to be added.
              </p>
            ) : (
              <ul className="mt-3 space-y-1.5 text-sm sm:text-[15px] text-ink/90 font-body">
                {entry.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-2">
                    <span aria-hidden="true" className="text-ink-soft">
                      –
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4">
              <CVDownloadButton category={lens} label={categoryLabel(categories, lens)} />
            </div>
          </article>
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-8">
          <p className="font-hand text-lg text-ink-soft mb-3">Also on the CV</p>
          <ul className="space-y-2">
            {rest.map((entry) => (
              <li
                key={entry.id}
                className="rounded-md border border-ink-soft/10 bg-paper-soft px-4 py-2.5 text-sm text-ink-soft font-body flex flex-wrap justify-between gap-x-3 gap-y-0.5"
              >
                <span>
                  <span className="text-ink">{entry.role}</span> — {entry.employer}
                </span>
                <span className="text-ink-soft/80">{entry.dates}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
