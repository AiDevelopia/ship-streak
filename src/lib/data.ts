// Where the app gets its data. Today: sample data only, so anyone can run it
// with no keys. Task #9 adds Supabase tables; then these functions read from
// Supabase when NEXT_PUBLIC_SUPABASE_URL is set, and fall back to sample data
// when it isn't.
//
// Each function is async and waits for a request first: sample dates are
// relative to "now", and real data will be read per request too. Pages show
// this data inside <Suspense>, which Next.js 16 requires for request-time data.
import { connection } from "next/server";
import { SAMPLE_BUILDERS, sampleLogs } from "./sample-data";
import { currentStreak, localDate } from "./streak";
import type { Builder, Log } from "./types";

export async function getBuilders(): Promise<Builder[]> {
  await connection();
  return SAMPLE_BUILDERS;
}

export async function getBuilder(handle: string): Promise<Builder | undefined> {
  await connection();
  return SAMPLE_BUILDERS.find((b) => b.handle === handle);
}

/** Newest first. */
export async function getLogs(handle?: string): Promise<Log[]> {
  await connection();
  return sampleLogs()
    .filter((log) => !handle || log.handle === handle)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function streakFor(builder: Builder): Promise<number> {
  const logs = await getLogs(builder.handle);
  return currentStreak(
    logs.map((l) => l.date),
    localDate(new Date(), builder.timeZone),
    builder.restDays,
    builder.holidays,
  );
}
