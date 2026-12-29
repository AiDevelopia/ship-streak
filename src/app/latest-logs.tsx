
import Link from "next/link";
import { ExternalLink, FileText, SquarePen } from "lucide-react";
import type { Builder, Log } from "@/lib/types";

type Props = {
  logs: Log[];
  builders: Builder[];
};

export default function LatestLogsClient({ logs, builders }: Props) {
  // Display every log, newest first.
  const latestLogs = [...logs].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const names = new Map(
    builders.map((builder) => [builder.handle, builder.name])
  );

  if (latestLogs.length === 0) {
    return (
      <div
        className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#a6b9ad] bg-[#f5faf6] px-6 py-8 text-center"
        role="status"
      >
        <FileText
          size={48}
          strokeWidth={1.5}
          className="text-green"
          aria-hidden="true"
        />

        <h3 className="mt-4 text-lg font-bold text-ink">
          No logs yet
        </h3>

        <p className="mt-1 max-w-xs text-sm text-gray-600">
          Be the first builder to share what you&apos;re building!
        </p>

        <Link
          href="/log"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <SquarePen size={16} strokeWidth={2.5} />
          Post your first log
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-5 space-y-4">
      {latestLogs.map((log) => {
        const name = names.get(log.handle) ?? log.handle;

        return (
          <li
            key={log.id}
            className="flex min-w-0 items-start gap-4 rounded-2xl border border-[#e5e9e7] bg-white px-4 py-4 shadow-sm transition hover:border-[#b6cabe] sm:gap-5 sm:px-7"
          >
            {/* Clicking the avatar opens the builder profile */}
            <Link
              href={`/u/${log.handle}`}
              aria-label={`Open ${name}'s profile`}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F5132] text-xl font-bold text-white transition hover:brightness-110"
            >
              {name.charAt(0).toUpperCase()}
            </Link>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                {/* Clicking the name also opens the profile */}
                <Link
                  href={`/u/${log.handle}`}
                  className="font-bold text-ink hover:underline"
                >
                  {name}
                </Link>

                <time
                  dateTime={log.date}
                  className="text-sm text-gray-500"
                >
                  {log.date}
                </time>
              </div>

              <p className="mt-1 break-words leading-relaxed text-ink">
                {log.text}
              </p>

              {/* Show an external link only when the log has a valid URL */}
              {log.link && /^https?:\/\//i.test(log.link) && (
                <a
                  href={log.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex max-w-full items-center gap-2 font-semibold text-[#0F5132] underline underline-offset-2 hover:brightness-75"
                >
                  <span className="break-all">{log.link}</span>
                  <ExternalLink size={16} className="shrink-0" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
