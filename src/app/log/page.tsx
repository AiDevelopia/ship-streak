
import { Suspense } from "react";
import { getBuilders, getLogs } from "@/lib/data";
import PostLogForm from "./post-log-form";

export default function PostLog() {
  return (
    <Suspense fallback={<p>Loading log form...</p>}>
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
  );
}
