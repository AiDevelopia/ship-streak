import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Image from "next/image";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ship Streak",
  description: "Post what you built today. Keep your streak. Built in public by Developia Build In Public.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <header className="bg-green text-white">
          <nav className="mx-auto flex max-w-3xl flex-nowrap items-center gap-3 px-5 py-4 text-sm sm:gap-6 sm:text-base">

            <Link
              href="/"
              className="shrink-0 whitespace-nowrap text-base font-extrabold sm:text-xl"
            >
              Ship Streak
            </Link>

            <Link
              href="/log"
              className="ml-auto shrink-0 whitespace-nowrap"
            >
              Post a log
            </Link>

            <Link
              href="/about"
              className="shrink-0 whitespace-nowrap"
            >
              About
            </Link>

            <Link
              href="/leaderboard"
              className="shrink-0 whitespace-nowrap"
            >
              Leaderboard
            </Link>

          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">{children}</main>
        {/* Task #3: a real footer and an About page. */}

        <footer className="mb-0 w-full rounded-none bg-green px-6 py-10 text-white md:px-10 md:py-12">
          <div className="mx-auto max-w-7xl">

            {/* Main footer columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

              {/* Brand and newsletter */}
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
                  Build daily. <span className="text-sun">Ship consistently.</span>
                </h2>

                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/80">
                  A community of developers building in public, sharing progress
                  and growing together.
                </p>

                {/* Future improvement : Newsletter UI - backend integration required */}
                {/*
                <div className="mt-6">
                  <h3 className="mb-3 font-bold">
                    Get the latest updates
                  </h3>

                  <div className="flex flex-col gap-2">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      aria-label="Your email address"
                      className="w-full rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/60 focus:border-sun"
                    />

                    <button
                      type="button"
                      className="w-full rounded-lg bg-sun px-5 py-3 font-bold text-ink transition hover:brightness-95"
                    >
                      Stay connected →
                    </button>
                  </div>
                </div> */}
              </div>

              {/* Explore */}
              <div>
                <h3 className="mb-4 text-lg font-bold">Explore</h3>
                <ul className="space-y-2 text-white/80">
                  <li><Link className="transition hover:text-sun" href="/">Home</Link></li>
                  <li><Link className="transition hover:text-sun" href="/about">About</Link></li>
                  <li><Link className="transition hover:text-sun" href="/leaderboard">Leaderboard</Link></li>
                  <li><Link className="transition hover:text-sun" href="/">Latest Logs</Link></li>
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
                    <a href="https://build.aidevelopia.com" target="_blank" rel="noopener noreferrer" className="transition hover:text-sun">
                      Developia ↗
                    </a>
                  </li>
                  {/* Future improvement :
                   <li>Discord</li>
                   <li>LinkedIn</li>
                   <li>X (Twitter)</li>
                   */}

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

            {/* Copyright and bottom links */}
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
