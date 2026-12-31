"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import AuthButton from "./auth-button";
import Toast from "./toast";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState("");

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleAuthMessage = useCallback((message: string) => {
    setAuthMessage(message);
  }, []);

  const closeToast = useCallback(() => {
    setAuthMessage("");
  }, []);

  const linkClass =
    "text-sm font-semibold text-white transition hover:text-sun";

  return (
    <header className="sticky top-0 z-50 w-full min-w-0 bg-green text-white">
      <nav className="mx-auto flex min-h-16 w-full min-w-0 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 md:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-w-0 shrink items-center gap-2"
        >
          <Image
            src="/icon.svg"
            alt="Ship Streak logo"
            width={36}
            height={36}
            priority
            className="shrink-0 rounded-full"
          />

          <span className="truncate text-xl font-extrabold tracking-tight">
            Ship Streak
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <Link href="/log" className={linkClass}>
            Post a log
          </Link>

          <Link href="/about" className={linkClass}>
            About
          </Link>

          <Link href="/leaderboard" className={linkClass}>
            Leaderboard
          </Link>

          <AuthButton
            onMessageChange={handleAuthMessage}
            onNavigate={closeMenu}
          />
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition hover:bg-white/10 md:hidden"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Authentication toast notification */}
      {authMessage && (
        <Toast message={authMessage} onClose={closeToast} />
      )}

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="w-full min-w-0 border-t border-white/15 px-5 py-5 md:hidden"
        >
          <div className="flex min-w-0 flex-col items-start gap-5">
            <Link href="/log" onClick={closeMenu} className={linkClass}>
              Post a log
            </Link>

            <Link href="/about" onClick={closeMenu} className={linkClass}>
              About
            </Link>

            <Link
              href="/leaderboard"
              onClick={closeMenu}
              className={linkClass}
            >
              Leaderboard
            </Link>

            <AuthButton
              onMessageChange={handleAuthMessage}
              onNavigate={closeMenu}
            />
          </div>
        </div>
      )}

      {/* Gold glow line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-sun to-transparent"
      />
    </header>
  );
}
