// Saves a log for whoever is signed in. It takes the Supabase client as an
// argument so tests can pass a stand-in.
import type { SupabaseClient } from "@supabase/supabase-js";
import { prepareLog, type PrepareLogResult } from "./post-log";

const SIGN_IN: PrepareLogResult = { ok: false, error: "Sign in to post a log." };
const NOT_SAVED: PrepareLogResult = {
  ok: false,
  error: "Your log wasn't saved. Please try again.",
};

/**
 * `supabase` must be the request's own client: it knows who is signed in, and
 * the database only lets a builder write their own logs.
 */
export async function saveLog(
  supabase: SupabaseClient | null,
  input: { text: unknown; link?: unknown },
  now: Date,
): Promise<PrepareLogResult> {
  if (!supabase) return SIGN_IN;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return SIGN_IN;

  const { data: builder, error } = await supabase
    .from("builders")
    .select("handle, time_zone")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) return NOT_SAVED;
  if (!builder) {
    return { ok: false, error: "We couldn't find your builder profile." };
  }

  const result = prepareLog(
    input,
    { handle: builder.handle, timeZone: builder.time_zone },
    now,
  );
  if (!result.ok) return result;

  const { error: insertError } = await supabase.from("logs").insert(result.log);
  return insertError ? NOT_SAVED : result;
}
