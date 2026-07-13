"use client";

import { useSiteData } from "./SiteDataContext";
import { useLens } from "./LensContext";
import { ScribbleUnderline } from "./Doodles";

export function ProfileBlock() {
  const { personal, profiles } = useSiteData();
  const { lens } = useLens();

  const profile = profiles.find((p) => p.category === lens);

  return (
    <section aria-label="Profile" className="mx-auto w-full max-w-3xl px-4 pt-4 pb-4">
      <p
        key={`title-${lens}`}
        className="font-body text-base sm:text-lg text-ink-soft animate-[fadein_0.25s_ease-out]"
      >
        {profile?.titleLine}
      </p>
      <ScribbleUnderline className="w-40 h-3 text-ink-soft mt-1" />

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-soft font-body list-none p-0 m-0">
        <li>{personal.location}</li>
        <li>
          <a
            href={`tel:${personal.phone.replace(/\s/g, "")}`}
            aria-label="Phone number"
            className="hover:text-ink underline decoration-dotted underline-offset-2"
          >
            {personal.phone}
          </a>
        </li>
        <li>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email address"
            className="hover:text-ink underline decoration-dotted underline-offset-2"
          >
            {personal.email}
          </a>
        </li>
        <li>
          <a
            href={`https://${personal.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hover:text-ink underline decoration-dotted underline-offset-2"
          >
            {personal.linkedin}
          </a>
        </li>
      </ul>

      <p
        key={`summary-${lens}`}
        className="mt-6 max-w-2xl font-body text-[15px] sm:text-base leading-relaxed text-ink/90 animate-[fadein_0.25s_ease-out]"
      >
        {profile?.summary}
      </p>
    </section>
  );
}
