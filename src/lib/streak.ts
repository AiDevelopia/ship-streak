// Streak rules. Starter version: counts days in a row with a log, ending today
// or yesterday. Days are compared as YYYY-MM-DD strings in the builder's own
// time zone.
//
// TODO (task #8): rest days don't break a streak, and a builder's "today" is
// their local date. Add tests for both before changing the rules.

/** YYYY-MM-DD of `now` in `timeZone`. */
export function localDate(now: Date, timeZone: string): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

function previousDay(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/**
 * Days in a row with at least one log. A streak still counts if the last log
 * was yesterday (you have until the end of today to post).
 */
export function currentStreak(logDates: string[], today: string): number {
  const days = new Set(logDates);
  let cursor = days.has(today) ? today : previousDay(today);
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = previousDay(cursor);
  }
  return streak;
}
