"use server";

import type { PrepareLogResult } from "@/lib/post-log";
import { saveLog } from "@/lib/save-log";
import { createClient } from "@/lib/supabase/server";

/** Checks a log from the form and saves it for the signed-in builder. */
export async function postLog(formData: FormData): Promise<PrepareLogResult> {
  return saveLog(
    await createClient(),
    { text: formData.get("text"), link: formData.get("link") },
    new Date(),
  );
}
