
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import AuthButton from "./auth-button";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ship Streak",
  description:
    "Post what you built today. Keep your streak. Built in public by Developia Build In Public.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen w-full flex-col bg-sky font-sans text-ink">
        {/* Header */}
        <header className="relative z-20 w-full bg-[#07502f] text-white shadow-sm">
          <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
            {/* Brand - left side */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight transition hover:text-[#ffc64b] sm:text-2xl"
            >
              <Image
                src="/icon.svg"
                alt="Ship Streak"
                width={30}
                height={30}
                priority
                className="shrink-0"
              />
              Ship Streak
            </Link>

            {/* Navigation - right side */}
            <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-6">
              <Link
                href="/log"
                className="rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:text-base"
              >
                Post a log
              </Link>

              <Link
                href="/about"
                className="rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:text-base"
              >
                About
              </Link>

              <Link
                href="/leaderboard"
                className="rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:text-base"
              >
                Leaderboard
              </Link>

              <AuthButton />
            </div>
          </nav>
        </header>

        {/* Page content */}
        <main className="w-full flex-1">{children}</main>

        {/* Footer */}
        <footer className="mb-0 w-full rounded-none bg-green px-6 py-10 text-white md:px-10 md:py-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {/* Brand */}
              <div>
                <Link href="/" className="inline-flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                    <Image
                      src="/icon.svg"
                      alt="Ship Streak logo"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-contain"
                    />
                  </div>

                  <span className="text-2xl font-extrabold">
                    Ship Streak
                  </span>
                </Link>

                <h2 className="mt-6 text-3xl font-extrabold leading-tight">
                  Build daily.{" "}
                  <span className="text-sun">Ship consistently.</span>
                </h2>

                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/80">
                  A community of developers building in public, sharing progress
                  and growing together.
                </p>
              </div>

              {/* Explore */}
              <div>
                <h3 className="mb-4 text-lg font-bold">Explore</h3>

                <ul className="space-y-2 text-white/80">
                  <li>
                    <Link className="transition hover:text-sun" href="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link className="transition hover:text-sun" href="/about">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition hover:text-sun"
                      href="/leaderboard"
                    >
                      Leaderboard
                    </Link>
                  </li>
                  <li>
                    <Link className="transition hover:text-sun" href="/">
                      Latest Logs
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contribute */}
              <div>
                <h3 className="mb-4 text-lg font-bold">Contribute</h3>

                <ul className="space-y-2 text-white/80">
                  <li>
                    <a
                      href="https://github.com/AiDevelopia/ship-streak"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-sun"
                    >
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/AiDevelopia/ship-streak/blob/main/CONTRIBUTING.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-sun"
                    >
                      Contributing Guide ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/AiDevelopia/ship-streak/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-sun"
                    >
                      Report an Issue ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://build.aidevelopia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-sun"
                    >
                      Build Season ↗
                    </a>
                  </li>
                </ul>
              </div>

              {/* Community */}
              <div>
                <h3 className="mb-4 text-lg font-bold">Community</h3>

                <ul className="space-y-2 text-white/80">
                  <li>
                    <a
                      href="https://build.aidevelopia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-sun"
                    >
                      Developia ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Closing message */}
            <div className="mt-12 border-t border-white/20 py-8">
              <h2 className="text-2xl font-extrabold md:text-3xl">
                Small steps. Real progress.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
                You don&apos;t have to build something big every day.
                Just keep showing up.
              </p>
            </div>

            {/* Copyright */}
            <div className="flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
              <p>
                © 2027 Ship Streak · A Developia Build In Public project
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
