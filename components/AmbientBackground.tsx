/**
 * Fixed, non-interactive ambient layer: abstract blur spheres, a faint grid
 * overlay and a vignette. Gives the spacious layout its high-tech, polished
 * gaming atmosphere without distracting from content.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Faint grid overlay, masked to fade toward the edges. */}
      <div className="absolute inset-0 bg-grid-lines [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_30%,#000_30%,transparent_85%)]" />

      {/* Ambient blur spheres in brand + creative accents. */}
      <div className="absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-violet/20 blur-[140px] animate-pulseGlow" />
      <div className="absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-azure/15 blur-[150px] animate-pulseGlow [animation-delay:2s]" />
      <div className="absolute bottom-[-12rem] left-1/3 h-[32rem] w-[32rem] rounded-full bg-brand/12 blur-[160px] animate-pulseGlow [animation-delay:4s]" />

      {/* Subtle top + bottom vignette to seat content on the mid-tone base. */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-base-950/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-base-950/80 to-transparent" />
    </div>
  );
}
