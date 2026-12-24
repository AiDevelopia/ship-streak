// Streak rules: counts logged days in the builder's own time zone.
// Rest days and holidays don't break a streak or add to it.
//

/** YYYY-MM-DD of `now` in `timeZone`. */
export function localDate(now: Date, timeZone: string): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** The day before `date`, as YYYY-MM-DD. */
function previousDay(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// The most holidays a builder can set in one calendar year.
export const MAX_HOLIDAYS_PER_YEAR = 15;

/** Says yes only if the date isn't in the past and that year has room. */
export function canAddHoliday(
  date: string,
  today: string,
  holidays: string[],
): boolean {
  const year = date.slice(0, 4);
  const used = holidays.filter((h) => h.startsWith(year)).length;
  return date >= today && used < MAX_HOLIDAYS_PER_YEAR;
}

/**
 * Walks back from today, counting logged days. Rest days and holidays are
 * skipped, an unlogged today is allowed, and any other missed day stops it.
 */
export function currentStreak(
  logDates: string[],
  today: string,
  restDays: number[] = [],
  holidays: string[] = [],
): number {
  const days = new Set(logDates);
  const earliest = [...days].sort()[0];
  let streak = 0;
  for (
    let cursor = today;
    earliest && cursor >= earliest;
    cursor = previousDay(cursor)
  ) {
    const weekday = new Date(`${cursor}T00:00:00Z`).getUTCDay();
    if (restDays.includes(weekday) || holidays.includes(cursor)) continue;
    if (days.has(cursor)) streak += 1;
    else if (cursor !== today) break;
  }
  return streak;
}
