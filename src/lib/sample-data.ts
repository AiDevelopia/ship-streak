
// Made-up builders and logs so the app runs with no keys and no database.
// Edit freely: nothing here is real.
import type { Builder, Log } from "./types";

export const SAMPLE_BUILDERS: Builder[] = [
  { user_id: "sample-ada", handle: "ada", name: "Ada", timeZone: "Africa/Lagos", restDays: [0], holidays: [], role: "Frontend" },
  { user_id: "sample-kofi", handle: "kofi", name: "Kofi", timeZone: "Africa/Accra", restDays: [], holidays: [], role: "Backend" },
  { user_id: "sample-mira", handle: "mira", name: "Mira", timeZone: "Europe/Berlin", restDays: [6, 0], holidays: [], role: "Designer" },
  { user_id: "sample-sam", handle: "sam", name: "Sam", timeZone: "America/New_York", restDays: [], holidays: [day(1), day(2)], role: "Tester" },
];

/** YYYY-MM-DD for `daysAgo` days before `from` (UTC), so the sample data always looks fresh. */
function day(daysAgo: number, from = new Date()): string {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate() - daysAgo));
  return d.toISOString().slice(0, 10);
}

export function sampleLogs(now = new Date()): Log[] {
  const plan: Record<
    string,
    { ago: number; text: string; link?: string }[]
  > = {
    ada: [
      {
        ago: 0,
        text: "Hooked the log list up to sample data.",
        link: "https://github.com/AiDevelopia/ship-streak",
      },
      { ago: 1, text: "Header and layout pass." },
      { ago: 2, text: "Read the README on a fresh laptop, fixed two steps." },
    ],
    kofi: [
      { ago: 0, text: "First draft of the streak rules." },
      { ago: 1, text: "Sketched the tables for builders and logs." },
      { ago: 2, text: "Looked at how Supabase row rules work." },
      { ago: 3, text: "Set up the project locally." },
      { ago: 4, text: "Picked my first task." },
    ],
    mira: [{ ago: 1, text: "Wireframes for the profile page." }],
    sam: [
      { ago: 0, text: "Tested on my phone, opened three issues." },
      { ago: 3, text: "Found a broken link in the footer." },
    ],
  };

  return Object.entries(plan).flatMap(([handle, entries]) =>
    entries.map(({ ago, text, link }) => ({
      id: `${handle}-${ago}`,
      handle,
      date: day(ago, now),
      text,
      ...(link ? { link } : {}),
    })),
  );
}
