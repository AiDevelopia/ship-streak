// Supabase client for later (task #9). Returns null until the two public
// values are set in .env.local, so the app keeps working on sample data.
// Never put the service role key here or in any NEXT_PUBLIC_ variable.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && anonKey ? createClient(url, anonKey) : null;
}
