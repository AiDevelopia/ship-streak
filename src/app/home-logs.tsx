
"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import type { Builder, Log } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import LatestLogsClient from "./latest-logs";

type Props = {
  logs: Log[];
  builders: Builder[];
};

function getGitHubUsername(user: User): string | null {
  const metadata = user.user_metadata;

  const metadataUsername =
    metadata?.user_name ||
    metadata?.preferred_username ||
    metadata?.username;

  if (
    typeof metadataUsername === "string" &&
    metadataUsername.trim()
  ) {
    return metadataUsername.trim();
  }

  const githubIdentity = user.identities?.find(
    (identity) => identity.provider === "github",
  );

  const identityData = githubIdentity?.identity_data;

  const identityUsername =
    identityData?.user_name ||
    identityData?.login ||
    identityData?.preferred_username;

  if (
    typeof identityUsername === "string" &&
    identityUsername.trim()
  ) {
    return identityUsername.trim();
  }

  return null;
}

export default function HomeLogs({ logs, builders }: Props) {
  const configured = Boolean(getSupabaseConfig());

  const [user, setUser] = useState<User | null>(null);
  const [authLoaded, setAuthLoaded] = useState(!configured);

  useEffect(() => {
    if (!configured) return;

    const supabase = createClient();

    if (!supabase) return;

    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      setUser(session?.user ?? null);
      setAuthLoaded(true);
    });

    void supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return;

      if (!error) {
        setUser(data.user);
      }

      setAuthLoaded(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured]);

  // Avoid briefly displaying the public feed while checking the session.
  if (!authLoaded) {
    return (
      <p
        className="mt-5 rounded-xl border border-[#e5e9e7] bg-white p-5 text-sm text-gray-500"
        role="status"
      >
        Loading logs...
      </p>
    );
  }

  const githubUsername = user
    ? getGitHubUsername(user)
    : null;

  if (!user) {
    return (
      <div>
        <h2 className="text-xl font-bold text-ink">
          Latest logs
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          What builders shipped recently.
        </p>

        <LatestLogsClient
          logs={logs}
          builders={builders}
        />
      </div>
    );
  }

  const normalizedUsername = githubUsername?.toLowerCase();

  const ownLogs = normalizedUsername
    ? logs.filter(
        (log) =>
          log.handle.toLowerCase() === normalizedUsername,
      )
    : [];

  const sortedOwnLogs = [...ownLogs].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">
        Your logs
      </h2>

      <p className="mt-1 text-sm text-gray-600">
        Everything you&apos;ve posted, newest first.
      </p>

      <LatestLogsClient
        logs={sortedOwnLogs}
        builders={builders}
        personal
      />
    </div>
  );
}
