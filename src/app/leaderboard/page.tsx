import Link from "next/link";
import { Suspense } from "react";
import { getBuilders, getLogs, streakFor } from "@/lib/data";
import { rankLeaderboard } from "@/lib/leaderboard";

type Entry = {
  handle: string;
  name: string;
  role: string;
  streak: number;
  latestLogDate: string;
};

export default function Leaderboard() {
  return (
    <Suspense fallback={<p>Loading leaderboard...</p>}>
      <LeaderboardContent />
    </Suspense>
  );
}

async function LeaderboardContent() {
  const [builders, logs] = await Promise.all([
    getBuilders(),
    getLogs(),
  ]);

  const latestLogDates = new Map<string, string>();

  for (const log of logs) {
    const previous = latestLogDates.get(log.handle);

    if (!previous || log.date > previous) {
      latestLogDates.set(log.handle, log.date);
    }
  }

  const entries: Entry[] = await Promise.all(
    builders.map(async (builder) => {
      const streak = await streakFor(builder);

      return {
        handle: builder.handle,
        name: builder.name,
        role: builder.role,
        streak,
        latestLogDate: latestLogDates.get(builder.handle) ?? "",
      };
    }),
  );

  const rankedEntries = rankLeaderboard(entries);

  return <LeaderboardView entries={rankedEntries} />;
}

function LeaderboardView({
  entries,
}: {
  entries: (Entry & { rank: number })[];
}) {
  // First place is first in the DOM for screen readers.
  // Grid positioning preserves the visual 2nd, 1st, 3rd layout.
  const podium = entries.slice(0, 3);

  return (
    <section className="mx-auto max-w-lg px-4 pb-12 pt-6 text-[#102d24]">
      <h1 className="mb-8 text-center text-3xl font-bold">
        Leaderboard
      </h1>

      {entries.length === 0 ? (
        <p className="text-center">No builders to rank yet.</p>
      ) : (
        <>
          <div className="grid grid-cols-3 items-end gap-2 text-center">
            {podium.map((builder) => {
              const rank = builder.rank;

              const badge =
                rank === 1
                  ? "bg-[#f6bd36]"
                  : rank === 2
                    ? "bg-[#c7d2d8]"
                    : "bg-[#b8794e]";

              const position =
                rank === 1
                  ? "col-start-2 row-start-1"
                  : rank === 2
                    ? "col-start-1 row-start-1"
                    : "col-start-3 row-start-1";

              return (
                <div
                  key={builder.handle}
                  className={`flex min-w-0 flex-col items-center gap-2 ${position}`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {rank === 1 ? "👑" : "♛"}
                  </span>

                  <div
                    aria-hidden="true"
                    className={`flex shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#103f2c] font-bold text-white ${
                      rank === 1
                        ? "size-20 text-3xl"
                        : "size-16 text-2xl"
                    }`}
                  >
                    {Array.from(builder.name)[0]?.toUpperCase() ?? ""}
                  </div>

                  <span
                    className={`flex size-8 items-center justify-center rounded-full font-bold ${badge}`}
                  >
                    {rank}
                  </span>

                  <Link
                    href={`/u/${builder.handle}`}
                    className="max-w-full break-words font-bold underline"
                  >
                    {builder.name}
                  </Link>

                  {/* Visible role on the podium */}
                  {builder.role && (
                    <span className="max-w-full break-words rounded-lg bg-white px-2 py-1 text-xs font-semibold text-[#103f2c] sm:text-sm">
                      {builder.role}
                    </span>
                  )}

                  <span className="text-xs sm:text-sm">
                    🔥 {builder.streak}{" "}
                    {builder.streak === 1 ? "day" : "days"}
                  </span>
                </div>
              );
            })}
          </div>

          {entries.length > 3 && (
            <ol
              start={4}
              className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              {entries.slice(3).map((builder) => (
                <li
                  key={builder.handle}
                  className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 last:border-0"
                >
                  <span className="w-5 shrink-0 font-semibold">
                    {builder.rank}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d5edf7] font-bold"
                  >
                    {Array.from(builder.name)[0]?.toUpperCase() ?? ""}
                  </span>

                  <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
                    <Link
                      href={`/u/${builder.handle}`}
                      className="max-w-full break-words font-bold underline"
                    >
                      {builder.name}
                    </Link>

                    {/* Visible role in the ranked list */}
                    {builder.role && (
                      <span className="max-w-full break-words rounded-lg bg-[#e2f1e9] px-2 py-1 text-sm font-semibold text-[#103f2c]">
                        {builder.role}
                      </span>
                    )}
                  </div>

                  <span className="shrink-0 text-sm">
                    🔥 {builder.streak}{" "}
                    {builder.streak === 1 ? "day" : "days"}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </section>
  );
}