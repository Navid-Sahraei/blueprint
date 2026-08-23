/**
 * The Blueprint mark: three stacked courses stepping inward, the top one in
 * raspberry. It is the stepped-stack silhouette from the landing page reduced
 * to a glyph — a foundation with the current course flagged. The ink courses
 * inherit `currentColor`, so the mark sits correctly on ivory or on oxblood.
 */
export function BrandMark({
  className,
  size = 22,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
      className={className}
    >
      <rect x="2" y="19" width="24" height="5" rx="1.6" fill="currentColor" />
      <rect x="5.5" y="11.5" width="17" height="5" rx="1.6" fill="currentColor" />
      <rect x="9" y="4" width="10" height="5" rx="1.6" fill="var(--turquoise)" />
    </svg>
  );
}

/** Mark + wordmark, set in Fraunces. The site's signature lockup. */
export function Wordmark({
  className,
  markSize = 22,
  text = "text-[1.375rem]",
}: {
  className?: string;
  markSize?: number;
  text?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <BrandMark size={markSize} />
      <span
        className={`font-serif ${text} leading-none tracking-[-0.01em]`}
        style={{ fontVariationSettings: '"opsz" 40, "wght" 560, "SOFT" 0' }}
      >
        Blueprint
      </span>
    </span>
  );
}
