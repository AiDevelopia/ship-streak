import Link from "next/link";
import { Suspense } from "react";
import { getBuilders, getLogs } from "@/lib/data";

export default function Home() {
  return (
    <>
      <h1 className="text-5xl font-extrabold tracking-tight">Ship something every day.</h1>
      <p className="mt-3 text-lg">Post one line about what you built. Keep your streak going. Everyone can see the work.</p>
      <p className="mt-2 text-sm">You&apos;re looking at sample data. Nothing here is real yet.</p>

      <h2 className="mt-10 text-2xl font-bold">Latest logs</h2>
      {/* Task #2: better loading, empty and error messages. */}
      <Suspense fallback={<p className="mt-4">Loading logs...</p>}>
        <LatestLogs />
      </Suspense>
    </>
  );
}

async function LatestLogs() {
  const [logs, builders] = await Promise.all([getLogs(), getBuilders()]);
  const names = new Map(builders.map((b) => [b.handle, b.name]));

  return (
    <ul className="mt-4 space-y-3">
      {logs.map((log) => (
        <li key={log.id} className="border-2 border-ink bg-white p-4">
          <Link href={`/u/${log.handle}`} className="font-bold underline">
            {names.get(log.handle) ?? log.handle}
          </Link>
          <span className="ml-2 text-sm">{log.date}</span>
          <p className="mt-1">{log.text}</p>
        </li>
      ))}
    </ul>
  );
}
