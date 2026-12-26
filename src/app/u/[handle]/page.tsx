
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  Activity,
  CalendarDays,
  Check,
  Circle,
  ExternalLink,
  FileText,
  Flame,
  Minus,
  TrendingUp,
} from "lucide-react";
import { getBuilder, getLogs, streakFor } from "@/lib/data";
import { localDate } from "@/lib/streak";

type ActivityDay = {
  date: string;
  day: string;
  number: string;
  status: "logged" | "rest" | "missed";
};

function previousDay(date: string): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - 1);
  return value.toISOString().slice(0, 10);
}

function getActivity(
  today: string,
  logDates: string[],
  restDays: number[],
): ActivityDay[] {
  const loggedDates = new Set(logDates);
  const days: ActivityDay[] = [];

  for (let daysAgo = 6; daysAgo >= 0; daysAgo--) {
    let date = today;

    for (let i = 0; i < daysAgo; i++) {
      date = previousDay(date);
    }

    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();

    let status: ActivityDay["status"] = "missed";

    if (loggedDates.has(date)) {
      status = "logged";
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

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default function Profile(props: PageProps<"/u/[handle]">) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-medium text-ink/60" role="status">
              Loading profile...
            </p>
          </div>
        </main>
      }
    >
      <ProfileBody params={props.params} />
    </Suspense>
  );
}

async function ProfileBody({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const builder = await getBuilder(handle);

  if (!builder) notFound();

  const [streak, logs] = await Promise.all([
    streakFor(builder),
    getLogs(handle),
  ]);

  const today = localDate(new Date(), builder.timeZone);

  const activity = getActivity(
    today,
    logs.map((log) => log.date),
    builder.restDays,
  );

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-5xl">

        {/* Profile header */}
        <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-green text-2xl font-bold text-white sm:size-20 sm:text-3xl"
              aria-label={`${builder.name}'s avatar`}
            >
              {builder.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-green">
                Builder profile
              </p>

              <h1 className="break-words text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {builder.name}
              </h1>

              <p className="mt-1 text-sm text-ink/55 sm:text-base">
                @{builder.handle}
                <span className="mx-1">·</span>
                {builder.role}
              </p>
            </div>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full bg-sky px-4 py-2 text-sm font-semibold text-green">
            <span className="size-2 rounded-full bg-green" />
            Public profile
          </div>
        </header>

        {/* Statistics */}
        <section
          aria-label="Profile statistics"
          className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="rounded-3xl bg-sun p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink/70">
                Current streak
              </p>

              <Flame className="size-6 text-green" strokeWidth={1.8} />
            </div>

            <p className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {streak}
              <span className="ml-2 text-lg font-semibold">
                {streak === 1 ? "day" : "days"}
              </span>
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-ink/65">
              <TrendingUp className="size-4" />
              Consecutive days with activity
            </p>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink/60">
                Total logs
              </p>

              <FileText className="size-6 text-green" strokeWidth={1.8} />
            </div>

            <p className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {logs.length}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-ink/55">
              <Activity className="size-4" />
              Updates shared with the community
            </p>
          </div>
        </section>

        {/* Weekly activity */}
        <section className="mb-6 rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Activity className="size-5 text-green" />
                <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  Weekly activity
                </h2>
              </div>

              <p className="text-sm text-ink/55">
                A look at the last seven days
              </p>
            </div>

            <p className="text-xs text-ink/45">
              Builder&apos;s local time
            </p>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4">
            {activity.map((item) => {
              const isLogged = item.status === "logged";
              const isRest = item.status === "rest";

              return (
                <div
                  key={item.date}
                  className="flex min-w-0 flex-col items-center gap-2"
                  aria-label={`${item.day}, ${formatDate(item.date)}: ${
                    isLogged ? "Logged" : isRest ? "Rest day" : "No log"
                  }`}
                >
                  <span className="text-xs font-semibold text-ink/50 sm:text-sm">
                    {item.day}
                  </span>

                  <div
                    className={`flex aspect-square w-full max-w-14 items-center justify-center rounded-xl sm:rounded-2xl ${
                      isLogged
                        ? "bg-green text-white"
                        : isRest
                          ? "bg-sky text-green"
                          : "bg-ink/5 text-ink/40"
                    }`}
                  >
                    {isLogged ? (
                      <Check className="size-5" strokeWidth={2.5} />
                    ) : isRest ? (
                      <Minus className="size-5" strokeWidth={2} />
                    ) : (
                      <Circle className="size-3" strokeWidth={2} />
                    )}
                  </div>

                  <span className="text-xs font-medium text-ink/45">
                    {item.number}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-ink/10 pt-5">
            <div className="flex items-center gap-2 text-xs text-ink/60">
              <span className="size-3 rounded bg-green" />
              Logged
            </div>

            <div className="flex items-center gap-2 text-xs text-ink/60">
              <span className="size-3 rounded bg-sky" />
              Rest day
            </div>

            <div className="flex items-center gap-2 text-xs text-ink/60">
              <span className="size-3 rounded bg-ink/10" />
              No log
            </div>
          </div>
        </section>

        {/* Recent logs */}
        <section className="rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <FileText className="size-5 text-green" />

                <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  Recent logs
                </h2>
              </div>

              <p className="text-sm text-ink/55">
                The latest updates from {builder.name}
              </p>
            </div>

            <span className="shrink-0 rounded-full bg-sky px-3 py-1.5 text-xs font-bold text-green">
              {logs.length} {logs.length === 1 ? "post" : "posts"}
            </span>
          </div>

          {logs.length === 0 ? (
            <div
              className="rounded-2xl border border-dashed border-ink/20 bg-sky/30 px-5 py-10 text-center"
              role="status"
            >
              <CalendarDays className="mx-auto size-9 text-green" strokeWidth={1.5} />

              <h3 className="mt-3 font-bold text-ink">
                No logs yet
              </h3>

              <p className="mt-1 text-sm text-ink/55">
                This builder hasn&apos;t shared any updates.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {logs.map((log) => (
                <li
                  key={log.id}
                  className="rounded-2xl border border-ink/10 p-4 transition-colors hover:border-green/30 sm:p-5"
                >
                  <time
                    dateTime={log.date}
                    className="text-xs font-semibold uppercase tracking-wide text-green"
                  >
                    {formatDate(log.date)}
                  </time>

                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-ink sm:text-base">
                    {log.text}
                  </p>

                  {log.link && (
                    <a
                      href={log.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex max-w-full items-center gap-2 break-all text-sm font-semibold text-green underline decoration-green/30 underline-offset-4 transition-colors hover:decoration-green"
                    >
                      View shared link
                      <ExternalLink className="size-4 shrink-0" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Footer */}
        <footer className="py-8 text-center">
          <p className="text-xs font-medium text-ink/40">
            Built with consistency. Shared with Ship Streak.
          </p>
        </footer>
      </div>
    </main>
  );
}
