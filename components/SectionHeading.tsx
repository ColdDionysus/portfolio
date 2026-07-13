import type { ReactNode } from "react";
import { ScribbleUnderline } from "./Doodles";

export function SectionHeading({
  children,
  doodle,
  align = "left",
}: {
  children: ReactNode;
  doodle?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`relative mb-6 flex items-end gap-3 ${align === "center" ? "justify-center text-center" : ""}`}>
      <div>
        <h2 className="font-hand text-3xl sm:text-4xl text-ink leading-none">{children}</h2>
        <ScribbleUnderline className="w-28 h-3 text-ink-soft mt-1" />
      </div>
      {doodle ? <div className="text-ink-soft/70 shrink-0">{doodle}</div> : null}
    </div>
  );
}
