// Small original hand-drawn-style inline SVG doodles. Thin ink strokes, no fills,
// meant to sit quietly near relevant sections rather than act as icons.

type DoodleProps = {
  className?: string;
};

export function ScribbleUnderline({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 160 14"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M2 8.5C24 3.5 42 11.5 63 6.5C84 1.5 101 10.5 122 5.5C136 2.3 146 7 158 4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CompassBadge({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="16.5" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path
        d="M32 18 L37 30 L32 46 L27 30 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="1.8" fill="currentColor" />
      <path d="M32 8 L32 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32 51 L32 56" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 32 L13 32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M51 32 L56 32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CircuitSquiggle({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 48"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M4 24 H22 V10 H40 V24 H50"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 24 H62 V38 H76"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="24" r="2.4" fill="currentColor" />
      <circle cx="40" cy="10" r="2.4" fill="currentColor" />
      <circle cx="62" cy="38" r="2.4" fill="currentColor" />
      <circle cx="76" cy="38" r="2.4" fill="currentColor" />
      <rect x="16" y="20" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function PalletBox({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 56"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path d="M12 20 L32 10 L52 20 L32 30 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 20 V38 L32 48 V30" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M52 20 V38 L32 48" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 15 L40 25" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

export function CTAArrow({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M4 6 C 20 4, 34 14, 30 28"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 24 L30 28 L27 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeadsetSquiggle({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 60 48"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M10 26 C10 12, 50 12, 50 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="4" y="24" width="10" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="46" y="24" width="10" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M56 32 C 56 42, 44 42, 40 40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function StarBurst({ className = "" }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M12 2 L13.4 9.6 L21 11 L13.4 12.4 L12 20 L10.6 12.4 L3 11 L10.6 9.6 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
