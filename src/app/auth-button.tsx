"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { ChevronDown } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { getSafeRedirectPath } from "@/lib/safe-redirect";

type AuthButtonProps = {
  onMessageChange?: (message: string) => void;
  onNavigate?: () => void;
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

export default function AuthButton({
  onMessageChange,
  onNavigate,
}: AuthButtonProps) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const nameButtonRef = useRef<HTMLButtonElement>(null);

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
        setProfileMenuOpen(false);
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

  // Close the profile dropdown when clicking outside or pressing Escape.
  useEffect(() => {
    if (!profileMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        nameButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileMenuOpen]);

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
    setProfileMenuOpen(false);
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

        // Re-render server components with the signed-out cookies.
        router.refresh();
      }
    } catch {
      onMessageChange?.("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleProfileClick() {
    setProfileMenuOpen(false);
    onNavigate?.();
  }

  if (!configured) {
    return null;
  }

  const githubUsername = user ? getGitHubUsername(user) : null;

  return (
    <div
      ref={dropdownRef}
      className="relative flex min-w-0 flex-col items-end gap-1"
    >
      {user ? (
        <div className="flex min-w-0 max-w-full items-center gap-2">
          <div className="relative min-w-0">
            <button
              ref={nameButtonRef}
              type="button"
              onClick={() =>
                setProfileMenuOpen((open) => !open)
              }
              aria-expanded={profileMenuOpen}
              aria-haspopup="true"
              aria-controls="profile-dropdown"
              className="flex min-w-0 max-w-40 items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sun sm:max-w-48"
            >
              <span className="min-w-0 truncate">
                {getDisplayName(user)}
              </span>

              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`shrink-0 transition-transform ${
                  profileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileMenuOpen && (
              <div
                id="profile-dropdown"
                className="absolute left-0 top-full z-[60] mt-2 w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-green/15 bg-white p-1.5 text-ink shadow-xl md:left-auto md:right-0"
              >
                {githubUsername ? (
                  <Link
                    href={`/u/${encodeURIComponent(githubUsername)}`}
                    onClick={handleProfileClick}
                    className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-sky focus-visible:outline-2 focus-visible:outline-green"
                  >
                    Profile
                  </Link>
                ) : (
                  <span
                    className="block rounded-lg px-3 py-2.5 text-sm text-ground"
                    aria-disabled="true"
                  >
                    Profile unavailable
                  </span>
                )}
              </div>
            )}
          </div>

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
