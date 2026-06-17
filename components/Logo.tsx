/**
 * Inline SVG mark for the studio — a minimalist play/triangle prism inside a
 * rounded bounding box, rendered with the brand gradient. Self-contained so the
 * static export never depends on an external image asset.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="34" y2="34">
            <stop stopColor="#ffce6b" />
            <stop offset="0.5" stopColor="#ffb320" />
            <stop offset="1" stopColor="#8b6df0" />
          </linearGradient>
        </defs>
        <rect
          x="1.25"
          y="1.25"
          width="31.5"
          height="31.5"
          rx="9"
          stroke="url(#logoGrad)"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <path d="M13 11.2 L24 17 L13 22.8 Z" fill="url(#logoGrad)" />
        <circle cx="9.5" cy="9.5" r="1.4" fill="#40abf5" />
      </svg>
      <span className="font-display text-base font-semibold tracking-tight text-white">
        Creative<span className="text-brand">GameDev</span>
      </span>
    </span>
  );
}
