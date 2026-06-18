export default function EmptyState() {
  return (
    <div className="mt-16 flex min-h-64 flex-col items-center justify-center rounded-3xl border border-zinc-800 bg-[#0f0f0f] px-6 py-14 text-center shadow-2xl shadow-black/20">
      <div className="text-6xl" aria-hidden="true">
        🎲
      </div>

      <h2 className="mt-6 text-3xl font-bold tracking-tight text-white">
        No excuses yet
      </h2>

      <p className="mt-3 max-w-md text-base leading-7 text-zinc-500">
        Enter a scenario above and let Rejectify do the awkward part.
      </p>
    </div>
  );
}
