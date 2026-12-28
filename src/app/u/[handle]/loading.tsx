
export default function Loading() {
  return (
    <main
      className="w-full animate-pulse px-5 py-10"
      role="status"
      aria-label="Loading builder profile"
    >
      <span className="sr-only">Loading profile...</span>

      <div className="mx-auto w-full max-w-5xl">
        <div className="h-10 w-2/3 rounded bg-ink/10" />
        <div className="mt-3 h-4 w-40 rounded bg-ink/10" />
        <div className="mt-6 h-14 w-52 rounded bg-sun/50" />

        <div className="mt-10 space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border-2 border-ink bg-white p-4"
            >
              <div className="h-4 w-28 rounded bg-ink/10" />
              <div className="mt-3 h-4 w-full rounded bg-ink/10" />
              <div className="mt-2 h-4 w-3/4 rounded bg-ink/10" />
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm font-semibold">
          Loading builder profile...
        </p>
      </div>
    </main>
  );
}
