
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="w-full px-5 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mt-2 rounded-xl border-2 border-ink bg-white p-6" role="alert">
          <h2 className="text-xl font-bold">
            Something went wrong.
          </h2>

          <p className="mt-2">
            We couldn&apos;t load this profile. Please try again.
          </p>

          <button
            onClick={() => reset()}
            className="mt-4 rounded-lg border-2 border-ink bg-sun px-4 py-2 font-bold"
          >
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
