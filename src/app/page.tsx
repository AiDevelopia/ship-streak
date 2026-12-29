import Link from "next/link";
import { Suspense } from "react";
import {
  Code2,
  SquarePen,
  Flame,
  ArrowRight,
} from "lucide-react";
import { getBuilders, getLogs, streakFor } from "@/lib/data";
import LatestLogsClient from "./latest-logs";
import StreakCard from "./StreakCard";


export default function Home() {
  return (
    <main className="min-h-screen w-full min-w-0 bg-sky">
      {/* Hero */}
      <section className="relative w-full min-w-0 overflow-hidden bg-green text-white">
        <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col justify-between gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-12 md:min-h-[310px] md:flex-row md:items-center">
          {/* Hero content */}
          <div className="relative z-10 w-full min-w-0 max-w-xl">
            <h1 className="break-words text-[clamp(1.5rem,8vw,3rem)] font-extrabold leading-tight tracking-tight sm:text-5xl">
              Ship something
              <br />
              <span className="text-sun">every day.</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:text-base">
              Post one line about what you built.
              <br />
              Keep your streak going.
              <br />
              Everyone can see the work.
            </p>

            <Link
              href="/log"
              className="mt-6 inline-flex max-w-full items-center gap-2 rounded-lg bg-sun px-6 py-3 font-bold text-ink shadow-sm transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SquarePen size={18} strokeWidth={2.5} />
              Post a log
            </Link>

            <div className="mt-6 flex min-w-0 flex-wrap items-center gap-3 text-xs text-white/90">
              <div className="flex shrink-0 -space-x-2">
                {["A", "P", "L", "S"].map((letter) => (
                  <span
                    key={letter}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-green bg-[#dce9df] text-xs font-bold text-green"
                  >
                    {letter}
                  </span>
                ))}
              </div>

              <span className="min-w-0 break-words">
                Join builders shipping every day
              </span>
            </div>
          </div>

          {/* Streak card */}
          <div className="mx-auto w-full max-w-[340px] md:mr-12 md:w-[340px] md:shrink-0">
            <Suspense fallback={<div className="h-[370px]" />}>
              <StreakCard />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Yearly community activity calendar */}
      <Suspense fallback={<ActivityLoading />}>
        
      </Suspense>

      {/* Main content */}
      <section className="mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 gap-7 px-4 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,0.9fr)]">
        {/* Latest logs */}
        <div className="min-w-0">
          <div>
            <h2 className="text-xl font-bold text-ink">
              Latest logs
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              What builders shipped recently.
            </p>
          </div>

          <Suspense fallback={<LogsLoading />}>
            <LatestLogs />
          </Suspense>
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-5">
          {/* How it works */}
          <div className="min-w-0 rounded-xl bg-[#eaf3ed] p-5">
            <h2 className="text-lg font-bold text-ink">
              How it works
            </h2>

            <div className="mt-4 space-y-4">
              {[
                {
                  icon: Code2,
                  title: "1. Build something,",
                  description: "however small.",
                },
                {
                  icon: SquarePen,
                  title: "2. Post one line",
                  description: "about it.",
                },
                {
                  icon: Flame,
                  title: "3. Come back tomorrow",
                  description: "to grow your streak.",
                },
              ].map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="flex min-w-0 items-center gap-3 border-b border-[#d8e6dc] pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#9bb7a5] text-green">
                      <Icon size={20} strokeWidth={2} />
                    </div>

                    <p className="min-w-0 break-words text-sm leading-relaxed text-ink">
                      <span className="font-semibold">
                        {step.title}
                      </span>
                      <br />
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top streaks */}
          <Suspense fallback={<StreaksLoading />}>
            <TopStreaks />
          </Suspense>
        </aside>
      </section>
    </main>
  );
}

async function LatestLogs() {
  const [logs, builders] = await Promise.all([
    getLogs(),
    getBuilders(),
  ]);

  return (
    <LatestLogsClient
      logs={logs}
      builders={builders}
    />
  );
}

async function TopStreaks() {
  const builders = await getBuilders();

  const rankings = await Promise.all(
    builders.map(async (builder) => ({
      ...builder,
      streak: await streakFor(builder),
    }))
  );

  const topBuilders = rankings
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 3);

  return (
    <div className="min-w-0 rounded-xl border border-[#e5e9e7] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-ink">
        Top streaks
      </h2>

      <ol className="mt-4 space-y-3">
        {topBuilders.map((builder, index) => (
          <li
            key={builder.handle}
            className="flex min-w-0 items-center justify-between gap-2 border-b border-[#edf0ee] pb-3 last:border-0 last:pb-0"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  index === 0
                    ? "bg-sun text-[#654600]"
                    : index === 1
                      ? "bg-[#cbd2d0] text-[#27332d]"
                      : "bg-[#d9b17b] text-[#593b1a]"
                }`}
              >
                {index + 1}
              </span>

              <Link
                href={`/u/${builder.handle}`}
                className="truncate text-sm font-medium text-ink hover:underline"
              >
                {builder.name}
              </Link>
            </div>

            <span className="shrink-0 text-sm font-semibold text-[#26382e]">
              {builder.streak} days
            </span>
          </li>
        ))}
      </ol>

      <Link
        href="/leaderboard"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green hover:underline"
      >
        View leaderboard
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

function ActivityLoading() {
  return (
    <div
      className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-8"
      role="status"
    >
      <div className="animate-pulse rounded-xl border border-[#e5e9e7] bg-white p-6">
        <div className="h-6 w-48 rounded bg-ink/10" />
        <div className="mt-5 h-4 w-full rounded bg-ink/10" />
        <div className="mt-3 h-20 w-full rounded bg-ink/10" />
      </div>

      <span className="sr-only">
        Loading community activity...
      </span>
    </div>
  );
}

function LogsLoading() {
  return (
    <p
      className="mt-5 rounded-xl border border-[#e5e9e7] bg-white p-5 text-sm text-gray-500"
      role="status"
    >
      Loading latest logs...
    </p>
  );
}

function StreaksLoading() {
  return (
    <p
      className="rounded-xl border border-[#e5e9e7] bg-white p-5 text-sm text-gray-500"
      role="status"
    >
      Loading top streaks...
    </p>
  );
}