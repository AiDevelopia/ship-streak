
export type ActivityStatus = "logged" | "rest" | "holiday" | "missed";

export interface ActivityDay {
  date: string;
  day: string;
  number: string;
  status: ActivityStatus;
}

function previousDay(date: string): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - 1);
  return value.toISOString().slice(0, 10);
}

export function getActivity(
  today: string,
  logDates: string[],
  restDays: number[],
  holidays: string[] = [],
): ActivityDay[] {
  const loggedDates = new Set(logDates);
  const holidayDates = new Set(holidays);
  const days: ActivityDay[] = [];

  for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
    let date = today;

    for (let i = 0; i < daysAgo; i++) {
      date = previousDay(date);
    }

    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();

    let status: ActivityStatus = "missed";

    if (loggedDates.has(date)) {
      status = "logged";
    } else if (holidayDates.has(date)) {
      status = "holiday";
    } else if (restDays.includes(weekday)) {
      status = "rest";
    }

    days.push({
      date,
      day: new Intl.DateTimeFormat("en", {
        weekday: "short",
        timeZone: "UTC",
      }).format(new Date(`${date}T12:00:00Z`)),
      number: date.slice(-2),
      status,
    });
  }

  return days;
}
