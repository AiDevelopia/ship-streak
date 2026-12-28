
import { Suspense } from "react";
import { getBuilders, getLogs } from "@/lib/data";
import PostLogForm from "./post-log-form";

export default function PostLog() {
  return (
    <Suspense
      fallback={
        <main className="w-full px-5 py-10">
          <p role="status">Loading log form...</p>
        </main>
      }
    >
      <PostLogContent />
    </Suspense>
  );
}

async function PostLogContent() {
  const [logs, builders] = await Promise.all([
    getLogs(),
    getBuilders(),
  ]);

  return (
    <main className="w-full px-5 py-10">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold">
          Post today&apos;s log
        </h1>

        <p className="mt-3">
          Share one thing you built today. Keep your streak going.
        </p>

        <PostLogForm
          initialLogs={logs}
          builders={builders}
        />
      </div>
    </main>
  );
}
