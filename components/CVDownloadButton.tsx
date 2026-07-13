"use client";

import { useState } from "react";
import { useSiteData } from "./SiteDataContext";

function buildFilename(personalName: string, label: string): string {
  const namePart = personalName.trim().replace(/\s+/g, "_") || "CV";
  const categoryPart = label.replace(/[^a-zA-Z0-9]+/g, "") || "Full";
  return `${namePart}_${categoryPart}_CV.pdf`;
}

export function CVDownloadButton({
  category,
  label,
  variant = "tab",
}: {
  category: string;
  label: string;
  variant?: "tab" | "inline";
}) {
  const siteData = useSiteData();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleDownload() {
    setStatus("loading");
    try {
      const [{ pdf }, { CVDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/lib/pdf/CVDocument"),
      ]);
      const blob = await pdf(<CVDocument category={category} data={siteData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = buildFilename(siteData.personal.name, label);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatus("idle");
    } catch (err) {
      console.error("Failed to generate CV PDF", err);
      setStatus("error");
    }
  }

  const baseClasses =
    variant === "tab"
      ? "inline-flex items-center gap-2 rounded-t-md rounded-b-sm border border-ink-soft/30 bg-highlight/70 px-3 py-1.5 text-xs sm:text-sm font-medium text-ink shadow-sm hover:bg-highlight transition-colors"
      : "inline-flex items-center gap-2 rounded-full border border-ink-soft/30 px-3 py-1.5 text-xs sm:text-sm font-medium text-ink-soft hover:text-ink hover:border-ink-soft/60 transition-colors";

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === "loading"}
      aria-label={`Download ${label} CV as PDF`}
      className={`${baseClasses} disabled:opacity-60 disabled:cursor-wait`}
    >
      <DownloadIcon className="w-3.5 h-3.5" />
      {status === "loading" ? "Preparing…" : `Download ${label} CV`}
    </button>
  );
}

function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="M8 2v8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M4.5 7L8 10.5L11.5 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 12.5V13.5C2.5 13.7761 2.72386 14 3 14H13C13.2761 14 13.5 13.7761 13.5 13.5V12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
