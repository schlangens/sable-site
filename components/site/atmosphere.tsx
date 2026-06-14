/**
 * Fixed, non-interactive background atmosphere: a signal wash + edge vignette.
 * Kept deliberately cheap to paint (gradients only — no full-screen SVG noise
 * filter, which is a paint/LCP killer). Pointer-events disabled.
 */
export function Atmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* base */}
      <div className="absolute inset-0 bg-void" />
      {/* top signal wash */}
      <div className="glow-signal absolute inset-x-0 top-0 h-[55vh] opacity-60" />
      {/* edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,transparent_55%,var(--color-void)_100%)]" />
    </div>
  );
}
