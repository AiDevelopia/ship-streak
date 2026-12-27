
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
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

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <header className="bg-green text-white">
          <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4 sm:gap-6">
            <Link href="/" className="text-xl font-extrabold">
              Ship Streak
            </Link>

            <div className="ml-auto flex flex-wrap items-center justify-end gap-3 sm:gap-6">
              <Link href="/log" className="text-sm sm:text-base">
                Post a log
              </Link>

              <Link href="/leaderboard" className="text-sm sm:text-base">
                Leaderboard
              </Link>

              <AuthButton />
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
          {children}
        </main>

        <footer className="bg-ground px-5 py-4 text-center text-sm">
          Built in public by{" "}
          <a
            className="underline"
            href="https://build.aidevelopia.com"
          >
            Developia Build In Public
          </a>
        </footer>
      </body>
    </html>
  );
}
