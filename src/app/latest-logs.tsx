
import Link from "next/link";
import { FileText, SquarePen } from "lucide-react";
import type { Builder, Log } from "@/lib/types";

type Props = {
  logs: Log[];
  builders: Builder[];
  personal?: boolean;
};

export default function LatestLogsClient({
  logs,
  builders,
  personal = false,
}: Props) {
  if (logs.length === 0) {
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
          {personal ? "No logs yet" : "No logs yet"}
        </h3>

        <p className="mt-1 max-w-xs text-sm text-gray-600">
          {personal
            ? "You haven't posted anything yet. Share what you're building and start your streak!"
            : "Be the first builder to share what you're building!"}
        </p>

        <Link
          href="/log"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <SquarePen size={16} strokeWidth={2.5} />
          {personal ? "Post a log" : "Post your first log"}
        </Link>
      </div>
    );
  }

  const names = new Map(
    builders.map((builder) => [builder.handle, builder.name]),
  );

  return (
    <ul className="mt-5 space-y-3">
      {logs.map((log) => {
        const name = names.get(log.handle) ?? log.handle;

        return (
          <li
            key={log.id}
            className="flex gap-3 rounded-xl border border-[#e5e9e7] bg-white p-4 shadow-sm transition hover:border-[#b6cabe]"
          >
            <Link
              href={`/u/${log.handle}`}
              aria-label={`${name}'s profile`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green font-bold text-white transition hover:brightness-110"
            >
              {name.charAt(0).toUpperCase()}
            </Link>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link
                  href={`/u/${log.handle}`}
                  className="text-sm font-bold text-ink hover:underline"
                >
                  {name}
                </Link>

                <span className="text-xs text-gray-500">
                  {log.date}
                </span>
              </div>

              <p className="mt-1 break-words text-sm leading-relaxed text-[#26382e]">
                {log.text}
              </p>

              {log.link && /^https?:\/\//i.test(log.link) && (
                <a
                  href={log.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block break-all text-sm text-green underline underline-offset-2 hover:brightness-75"
                >
                  {log.link}
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
