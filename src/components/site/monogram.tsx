/**
 * Golden "ND" monogram used like belgradearbor's "AB" monogram:
 * hexagon outline + serif initials. Color comes from text-* classes.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="New Diganto monogram"
    >
      <path
        d="M32 4 L56 18 V46 L32 60 L8 46 V18 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="32"
        y="41"
        textAnchor="middle"
        fontSize="19"
        fontFamily="Georgia, 'Times New Roman', serif"
        letterSpacing="1"
        fill="currentColor"
      >
        ND
      </text>
    </svg>
  );
}
