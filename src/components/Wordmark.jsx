import { useId } from "react";

export default function Wordmark({ className = "" }) {
  const id = useId();
  const morpheFilter = `${id}-morphe`;
  const studioFilter = `${id}-studio`;

  return (
    <svg viewBox="0 0 752 278" role="img" aria-label="Morphé Studio" className={className}>
      <defs>
        {/* Convert tint to opacity, then soften subpixel edges from the PNGs. */}
        <filter id={morpheFilter} colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -23.2 0 0 23.11 0" />
          <feGaussianBlur stdDeviation="0.32" />
        </filter>
        <filter id={studioFilter} colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 -20.4 20.36 0" />
          <feGaussianBlur stdDeviation="0.32" />
        </filter>
      </defs>
      <image href="/media/morphe-title.png" width="728" height="244" filter={`url(#${morpheFilter})`} />
      <image href="/media/studio-title.png" x="493" y="189" width="259" height="87" filter={`url(#${studioFilter})`} />
    </svg>
  );
}
