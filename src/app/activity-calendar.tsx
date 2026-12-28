
import { getLogs } from "@/lib/data";

const WEEKS = 53;

const COLORS = {
  logged: "#0F5132",
  rest: "#CFE8F3",
  holiday: "#FFC24B",
  empty: "#edf2ee",
} as const;

const GLOBAL_HOLIDAYS: Record<string, string> = {
  "2026-01-01": "New Year's Day",
  "2026-02-14": "Valentine's Day",
  "2026-03-08": "International Women's Day",
  "2026-04-22": "Earth Day",
  "2026-05-01": "International Workers' Day",
  "2026-06-05": "World Environment Day",
  "2026-09-21": "International Day of Peace",
  "2026-10-31": "Halloween",
  "2026-12-25": "Christmas Day",
  "2026-12-31": "New Year's Eve",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

type DayStatus = "logged" | "rest" | "holiday" | "empty";

function toKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function addDays(date: Date, amount: number): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + amount
  );
}

function parseDate(value: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00`);
  }

  return new Date(value);
}

function getDayStatus(
  date: Date,
  count: number
): DayStatus {
  const key = toKey(date);

  // Logged days always take priority.
  if (count > 0) return "logged";

  // Global observances.
  if (GLOBAL_HOLIDAYS[key]) return "holiday";

  // Sunday is the default weekly rest day.
  if (date.getDay() === 0) return "rest";

  return "empty";
}

export default async function ActivityCalendar() {
  const logs = await getLogs();

  const counts: Record<string, number> = {};

  logs.forEach((log) => {
    const date = parseDate(log.date);

    if (Number.isNaN(date.getTime())) return;

    const key = toKey(date);
    counts[key] = (counts[key] ?? 0) + 1;
  });

  const now = new Date();
  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const monday = addDays(
    today,
    -((today.getDay() + 6) % 7)
  );

  const start = addDays(monday, -(WEEKS - 1) * 7);

  const days = Array.from({ length: WEEKS * 7 }, (_, index) => {
    const date = addDays(start, index);
    const key = toKey(date);
    const count = date <= today ? counts[key] ?? 0 : -1;

    return {
      date,
      key,
      count,
      status: count < 0
        ? null
        : getDayStatus(date, count),
    };
  });

  const months: { month: number; col: number }[] = [];

  for (let week = 0; week < WEEKS; week++) {
    const month = addDays(start, week * 7).getMonth();

    if (
      !months.length ||
      months[months.length - 1].month !== month
    ) {
      months.push({ month, col: week });
    }
  }

  const visibleMonths = months.filter(
    (month, index) =>
      !months[index + 1] ||
      months[index + 1].col - month.col >= 3
  );

  const todayEmpty = !counts[toKey(today)];

  return (
    <section
      className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-8"
      aria-labelledby="activity-heading"
    >
      <div className="rounded-xl border border-[#e5e9e7] bg-white p-5 shadow-sm sm:p-6">

        {/* Heading and current year */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="activity-heading"
              className="text-xl font-bold text-ink"
            >
              Community activity
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              Every square represents a day of shipping.
            </p>
          </div>

          <span className="text-sm font-semibold text-green">
            {now.getFullYear()}
          </span>
        </div>

        {/* Contribution calendar */}
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="min-w-[720px]">
            {/* Month labels */}
            <div
              className="grid gap-x-[3px]"
              style={{
                gridTemplateColumns: `36px repeat(${WEEKS}, minmax(10px, 1fr))`,
              }}
            >
              <div />

              {visibleMonths.map((month) => (
                <span
                  key={`${month.month}-${month.col}`}
                  className="whitespace-nowrap text-[10px] text-gray-500"
                  style={{
                    gridColumn: `${month.col + 2} / span 3`,
                  }}
                >
                  {MONTHS[month.month]}
                </span>
              ))}
            </div>

            {/* Weekday labels and daily squares */}
            <div
              className="mt-2 grid gap-[3px]"
              style={{
                gridTemplateColumns: `36px repeat(${WEEKS}, minmax(10px, 1fr))`,
                gridTemplateRows: "repeat(7, minmax(10px, 1fr))",
              }}
            >
              {["Mon", "", "Wed", "", "Fri", "", ""].map(
                (label, index) => (
                  <span
                    key={index}
                    className="flex items-center text-[10px] text-gray-500"
                    style={{
                      gridColumn: 1,
                      gridRow: index + 1,
                    }}
                  >
                    {label}
                  </span>
                )
              )}

              {days.map((day, index) => {
                const holidayName = GLOBAL_HOLIDAYS[day.key];

                const statusLabel =
                  day.status === "logged"
                    ? "Logged"
                    : day.status === "rest"
                      ? "Rest day"
                      : day.status === "holiday"
                        ? holidayName ?? "Holiday"
                        : "No log";

                return (
                  <div
                    key={day.key}
                    role={day.count >= 0 ? "img" : undefined}
                    aria-label={
                      day.count >= 0
                        ? `${statusLabel} on ${day.key}`
                        : undefined
                    }
                    title={
                      day.count >= 0
                        ? `${statusLabel} on ${day.key}${
                            day.count > 0
                              ? ` (${day.count} ${
                                  day.count === 1 ? "log" : "logs"
                                })`
                              : ""
                          }`
                        : undefined
                    }
                    className="aspect-square w-full rounded-[2px]"
                    style={{
                      gridColumn: Math.floor(index / 7) + 2,
                      gridRow: (index % 7) + 1,
                      backgroundColor:
                        day.status === null
                          ? "transparent"
                          : COLORS[day.status],
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Activity legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            {todayEmpty
              ? "Today is still empty. Post a log to keep your streak."
              : "You logged today. Your streak is safe."}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-1.5">
              <span
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ backgroundColor: COLORS.logged }}
              />
              <span className="text-xs text-gray-500">Logged</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ backgroundColor: COLORS.rest }}
              />
              <span className="text-xs text-gray-500">Rest day</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ backgroundColor: COLORS.holiday }}
              />
              <span className="text-xs text-gray-500">Holiday</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ backgroundColor: COLORS.empty }}
              />
              <span className="text-xs text-gray-500">No log</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
