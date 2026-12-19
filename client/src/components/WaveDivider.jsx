/**
 * Curved divider echoing the swoosh on the brand's business card: a thin teal
 * band riding above a solid wave. The solid wave uses `currentColor`, so set its
 * colour with a text class (e.g. text-white to match the next section, or
 * text-primary when it sits on top of the navy footer).
 */
export default function WaveDivider({ className = 'text-background', position = 'absolute -bottom-px left-0' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`${position} w-full h-8 md:h-16 pointer-events-none block ${className}`}
    >
      <path d="M0 50 C 340 6, 780 98, 1440 22 L1440 90 L0 90 Z" className="fill-brand-teal" />
      <path d="M0 70 C 420 22, 900 100, 1440 50 L1440 90 L0 90 Z" fill="currentColor" />
    </svg>
  );
}
