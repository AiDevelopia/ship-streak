
export default function Loading() {
  return (
    <section
      role="status"
      aria-label="Loading home page"
      className="animate-pulse"
    >
      <span className="sr-only">Loading your feed...</span>

      <div className="h-10 w-3/4 rounded bg-ink/10" />

      <div className="mt-4 h-4 w-full rounded bg-ink/10" />
      <div className="mt-2 h-4 w-2/3 rounded bg-ink/10" />

      <div className="mt-10 h-7 w-40 rounded bg-ink/10" />

      <div className="mt-4 space-y-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="border-2 border-ink bg-white p-4"
          >
            <div className="h-4 w-32 rounded bg-ink/10" />
            <div className="mt-3 h-4 w-full rounded bg-ink/10" />
            <div className="mt-2 h-4 w-2/3 rounded bg-ink/10" />
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm font-semibold">
        Loading your latest logs...
      </p>
    </section>
  );
}
