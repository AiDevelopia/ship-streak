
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
        {/* FULL-WIDTH NAVBAR */}
        <header className="relative z-20 w-full bg-[#07502f] text-white shadow-sm">
          <nav className="flex w-full flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-extrabold tracking-tight transition hover:text-[#ffc64b] sm:text-2xl"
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

            <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-6">
              <Link
                href="/log"
                className="inline-flex items-center rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:px-3 sm:text-base"
              >
                Post a log
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:px-3 sm:text-base"
              >
                About
              </Link>

              <Link
                href="/leaderboard"
                className="inline-flex items-center rounded-lg px-2 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10 hover:text-[#ffc64b] sm:px-3 sm:text-base"
              >
                Leaderboard
              </Link>

              <AuthButton />
            </div>
          </nav>
        </header>

        {/* FULL-WIDTH PAGE CONTENT */}
        <div className="w-full flex-1">{children}</div>

        {/* FULL-WIDTH FOOTER */}
        <footer className="w-full bg-ground px-5 py-4 text-center text-sm text-ink">
          Built in public by{" "}
          <a
            className="font-semibold underline"
            href="https://build.aidevelopia.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Developia Build In Public
          </a>
        </footer>
      </body>
    </html>
  );
}
