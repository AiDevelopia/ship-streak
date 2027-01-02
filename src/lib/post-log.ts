// The rules for a new log, checked on the server. The form checks too, but
// anything sent from a browser can be changed, so these are the ones that count.
import { localDate } from "./streak";
import type { Builder, Log } from "./types";

export const MAX_LOG_LENGTH = 280;

/** A checked log, ready to save. The database gives it its id. */
export type NewLog = Omit<Log, "id">;

export type PrepareLogResult =
  | { ok: true; log: NewLog }
  | { ok: false; error: string };

function isWebLink(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Checks what was typed and dates it in the builder's own time zone.
 * `builder` must come from the signed-in account, never from the form.
 */
export function prepareLog(
  input: { text: unknown; link?: unknown },
  builder: Pick<Builder, "handle" | "timeZone">,
  now: Date,
): PrepareLogResult {
  const text = typeof input.text === "string" ? input.text.trim() : "";
  if (!text) {
    return { ok: false, error: "Please enter what you built today." };
  }
  if (text.length > MAX_LOG_LENGTH) {
    return {
      ok: false,
      error: `Your log must be ${MAX_LOG_LENGTH} characters or fewer.`,
    };
  }

  // No link arrives as undefined, null or an empty string.
  const rawLink = input.link ?? "";
  const link = typeof rawLink === "string" ? rawLink.trim() : null;
  if (link === null || (link && !isWebLink(link))) {
    return { ok: false, error: "The link must start with http or https." };
  }

  return {
    ok: true,
    log: {
      handle: builder.handle,
      date: localDate(now, builder.timeZone),
      text,
      ...(link ? { link } : {}),
    },
  };
}
