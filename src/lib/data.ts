// Where the app gets its data. Reads from Supabase when
// NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set, and
// falls back to sample data when they aren't, so anyone can run it with no keys.
//
// The Supabase tables (supabase/migrations/001_builders_and_logs.sql) mirror
// these types: snake_case columns are mapped to the camelCase fields below.
//
// Each function is async and waits for a request first: sample dates are
// relative to "now", and real data will be read per request too. Pages show
// this data inside <Suspense>, which Next.js 16 requires for request-time data.
import { connection } from "next/server";
import { SAMPLE_BUILDERS, sampleLogs } from "./sample-data";
import { currentStreak, localDate } from "./streak";
import { getSupabase } from "./supabase";
import type { Builder, Log } from "./types";

const supabase = getSupabase();

function toBuilder(row: Record<string, unknown>): Builder {
  return {
    user_id: (row.user_id as string) ?? "",
    handle: row.handle as string,
    name: row.name as string,
    timeZone: (row.time_zone as string) ?? "",
    restDays: (row.rest_days as number[]) ?? [],
    holidays: (row.holidays as string[]) ?? [],
    role: (row.role as string) ?? "",
  };
}

function toLog(row: Record<string, unknown>): Log {
  return {
    id: (row.id as string) ?? crypto.randomUUID(),
    handle: (row.handle as string) ?? "",
    date: (row.date as string) ?? "",
    text: (row.text as string) ?? "",
    ...((row.link as string | undefined) ? { link: row.link as string } : {}),
  };
}

export async function getBuilders(): Promise<Builder[]> {
  await connection();
  if (supabase) {
    const { data, error } = await supabase.from("builders").select("*");
    if (error) throw error;
    return (data ?? []).map(toBuilder);
  }
  return SAMPLE_BUILDERS;
}

export async function getBuilder(handle: string): Promise<Builder | undefined> {
  await connection();
  if (supabase) {
    const { data, error } = await supabase
      .from("builders")
      .select("*")
      .eq("handle", handle)
      .maybeSingle();
    if (error) throw error;
    return data ? toBuilder(data) : undefined;
  }
  return SAMPLE_BUILDERS.find((b) => b.handle === handle);
}

/** Newest first. */
export async function getLogs(handle?: string): Promise<Log[]> {
  await connection();
  if (supabase) {
    let query = supabase
      .from("logs")
      .select("*")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });
    if (handle) {
      query = query.eq("handle", handle);
    }
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(toLog);
  }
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
