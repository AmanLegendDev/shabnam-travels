
export default function Loading() {
  return (
    <main
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#FAF9F6] px-6"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex w-full max-w-sm flex-col items-center text-center">

        {/* Brand mark */}
        <div
          className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#183B35] shadow-[0_12px_35px_rgba(24,59,53,0.16)]"
          aria-hidden="true"
        >
          <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-white/25 border-t-[#D9AD63]" />
        </div>

        {/* Brand */}
        <p className="font-heading text-xl font-semibold tracking-tight text-[#183B35]">
          Shabnam Travels
        </p>

        <p className="mt-2 text-sm text-[#183B35]/60">
          Preparing your next journey...
        </p>

        {/* Loading indicator */}
        <div
          className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-[#183B35]/10"
          aria-hidden="true"
        >
          <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-[#B78A45]" />
        </div>

        {/* Supporting text */}
        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#183B35]/40">
          Discover • Explore • Experience
        </p>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-110%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(220%);
          }
        }
      `}</style>
    </main>
  );
}
