/** Decorative layers behind the hero: aurora blobs, a dot grid and fine lines. */
export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[56rem] overflow-hidden">
      <div className="home-lines absolute inset-0 opacity-70" />
      <div className="home-dots absolute inset-0" />

      <div className="home-blob absolute -left-24 top-8 h-[28rem] w-[28rem] rounded-full bg-[var(--home-blob-1)] opacity-40 blur-3xl dark:opacity-30" />
      <div
        className="home-blob absolute right-0 top-0 h-[26rem] w-[26rem] rounded-full bg-[var(--home-blob-2)] opacity-30 blur-3xl dark:opacity-20"
        style={{ animationDelay: '-7s' }}
      />
      <div
        className="home-blob absolute left-1/3 top-64 h-[24rem] w-[24rem] rounded-full bg-[var(--home-blob-3)] opacity-30 blur-3xl dark:opacity-20"
        style={{ animationDelay: '-13s' }}
      />
      <div
        className="home-blob absolute bottom-24 right-1/4 h-[18rem] w-[18rem] rounded-full bg-[var(--home-blob-4)] opacity-25 blur-3xl dark:opacity-15"
        style={{ animationDelay: '-4s' }}
      />

      {/* Fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[var(--color-surface)]" />
    </div>
  )
}
