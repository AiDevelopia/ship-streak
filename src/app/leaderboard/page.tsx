import Link from "next/link";
import { Suspense } from "react";
import { getBuilders, getLogs, streakFor } from "@/lib/data";

type Entry = {
  handle: string;
  name: string;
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
      streak,
      latestLogDate: latestLogDates.get(builder.handle) ?? "",
    };
  }),
);

  entries.sort(
    (a, b) =>
      b.streak - a.streak ||
      b.latestLogDate.localeCompare(a.latestLogDate) ||
      a.handle.localeCompare(b.handle),
  );

  return <LeaderboardView entries={entries} />;
}

function LeaderboardView({ entries }: { entries: Entry[] }) {
  const podium = [entries[1], entries[0], entries[2]];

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
            {podium.map((builder, position) => {
              if (!builder) return <div key={position} />;

              const rank = position === 0 ? 2 : position === 1 ? 1 : 3;
              const badge = rank === 1
                ? "bg-[#f6bd36]"
                : rank === 2
                  ? "bg-[#c7d2d8]"
                  : "bg-[#b8794e]";

              return (
                <div key={builder.handle} className="flex flex-col items-center gap-2">
                  <span className="text-3xl" aria-hidden="true">
                    {rank === 1 ? "👑" : "♛"}
                  </span>
                  <div className={`flex items-center justify-center rounded-full border-4 border-white bg-[#103f2c] font-bold text-white ${
                    rank === 1 ? "size-20 text-3xl" : "size-16 text-2xl"
                  }`}>
                    {builder.name.charAt(0).toUpperCase()}
                  </div>
                  <span className={`flex size-8 items-center justify-center rounded-full font-bold ${badge}`}>
                    {rank}
                  </span>
                  <Link href={`/u/${builder.handle}`} className="font-bold underline">
                    {builder.name}
                  </Link>
                  <span className="text-xs sm:text-sm">
                    🔥 {builder.streak} {builder.streak === 1 ? "day" : "days"}
                  </span>
                </div>
              );
            })}
          </div>

          {entries.length > 3 && (
            <ol start={4} className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
              {entries.slice(3).map((builder, index) => (
                <li key={builder.handle} className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 last:border-0">
                  <span className="w-5 font-semibold">{index + 4}</span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d5edf7] font-bold">
                    {builder.name.charAt(0).toUpperCase()}
                  </span>
                  <Link href={`/u/${builder.handle}`} className="flex-1 font-bold underline">
                    {builder.name}
                  </Link>
                  <span className="text-sm">
                    🔥 {builder.streak} {builder.streak === 1 ? "day" : "days"}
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