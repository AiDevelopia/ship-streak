
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

type AuthButtonProps = {
  onMessageChange?: (message: string) => void;
};

function getDisplayName(user: User): string {
  const metadata = user.user_metadata;

  return (
    metadata?.full_name ||
    metadata?.name ||
    metadata?.user_name ||
    metadata?.preferred_username ||
    "GitHub user"
  );
}

export default function AuthButton({
  onMessageChange,
}: AuthButtonProps) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const configured = Boolean(getSupabaseConfig());

  useEffect(() => {
    if (!configured) return;

    const supabase = createClient();

    if (!supabase) return;

    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setUser(session?.user ?? null);
      }
    });

    void supabase.auth.getUser().then(({ data, error }) => {
      if (active && !error) {
        setUser(data.user);
      }
    });

    const currentUrl = new URL(window.location.href);

    if (currentUrl.searchParams.get("authError") === "1") {
      window.setTimeout(() => {
        if (active) {
          onMessageChange?.(
            "Sign-in was cancelled or couldn't be completed. Please try again.",
          );
        }
      }, 0);

      currentUrl.searchParams.delete("authError");

      window.history.replaceState(
        null,
        "",
        `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`,
      );
    }

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured, onMessageChange]);

  async function signIn() {
    const supabase = createClient();

    if (!supabase) return;

    setLoading(true);
    onMessageChange?.("");

    try {
      const currentUrl = new URL(window.location.href);

      currentUrl.searchParams.delete("authError");

      const returnPath = getSafeRedirectPath(
        `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`,
      );

      const callbackUrl = new URL(
        "/auth/callback",
        window.location.origin,
      );

      callbackUrl.searchParams.set("next", returnPath);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "github",
        options: {
          redirectTo: callbackUrl.toString(),
        },
      });

      if (error) {
        onMessageChange?.("Couldn't start sign-in. Please try again.");
        setLoading(false);
      }
    } catch {
      onMessageChange?.("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  async function signOut() {
    const supabase = createClient();

    if (!supabase) return;

    setLoading(true);
    onMessageChange?.("");

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        onMessageChange?.("Couldn't sign out. Please try again.");
      } else {
        setUser(null);

        // Show reusable success toast after successful sign-out.
        onMessageChange?.(
          "You've signed out. See you on your next streak!",
        );

        // Re-render server components (the streak card) with the signed-out cookies.
        router.refresh();
      }
    } catch {
      onMessageChange?.("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!configured) {
    return null;
  }

  return (
    <div className="flex flex-col items-end gap-1">
      {user ? (
        <div className="flex max-w-full items-center gap-2">
          <span className="max-w-28 truncate text-sm font-semibold sm:max-w-40">
            {getDisplayName(user)}
          </span>

          <button
            type="button"
            onClick={signOut}
            disabled={loading}
            className="shrink-0 rounded-lg border border-white/40 px-3 py-2 text-sm font-semibold transition hover:bg-white/10 disabled:opacity-60"
          >
            {loading ? "Signing out..." : "Sign out"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={signIn}
          disabled={loading}
          className="shrink-0 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-green transition hover:bg-white/90 disabled:opacity-60"
        >
          {loading ? "Connecting..." : "Sign in with GitHub"}
        </button>
      )}
    </div>
  );
}
