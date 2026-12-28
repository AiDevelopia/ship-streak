
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, SquarePen } from "lucide-react";
import type { Builder, Log } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";

type Props = {
  logs: Log[];
  builders: Builder[];
};

type AuthStatus = "checking" | "signed-in" | "signed-out";

export default function LatestLogsClient({ logs, builders }: Props) {
  const configured = Boolean(getSupabaseConfig());
  const [authStatus, setAuthStatus] = useState<AuthStatus>(
    configured ? "checking" : "signed-out"
  );

  useEffect(() => {
    if (!configured) return;

    const supabase = createClient();

    if (!supabase) {
      return;
    }

    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setAuthStatus(session?.user ? "signed-in" : "signed-out");
      }
    });

    void supabase.auth.getUser().then(({ data, error }) => {
      if (active) {
        setAuthStatus(!error && data.user ? "signed-in" : "signed-out");
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured]);

  if (authStatus === "checking") {
    return (
      <p
        className="mt-5 rounded-xl border border-[#e5e9e7] bg-white p-5 text-sm text-gray-500"
        role="status"
      >
        Loading latest logs...
      </p>
    );
  }

  if (authStatus === "signed-out" || logs.length === 0) {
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

  const names = new Map(
    builders.map((builder) => [builder.handle, builder.name])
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
            </div>
          </li>
        );
      })}
    </ul>
  );
}
