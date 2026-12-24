
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getBuilder, getLogs, streakFor } from "@/lib/data";

export default function Profile(props: PageProps<"/u/[handle]">) {
  return (
    <Suspense
      fallback={
        <p
          className="mt-4"
          role="status"
          aria-live="polite"
        >
          Loading profile...
        </p>
      }
    >
      <ProfileBody params={props.params} />
    </Suspense>
  );
}

async function ProfileBody({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;

  const builder = await getBuilder(handle);

  if (!builder) notFound();

  const [streak, logs] = await Promise.all([
    streakFor(builder),
    getLogs(handle),
  ]);

  return (
    <>
      <h1 className="text-4xl font-extrabold">
        {builder.name}
      </h1>

      <p className="mt-1">{builder.role}</p>

      <p className="mt-6 inline-block bg-sun px-4 py-2 text-2xl font-bold">
        {streak} {streak === 1 ? "day" : "days"} in a row
      </p>

      {logs.length === 0 ? (
        <p
          className="mt-8 border-2 border-dashed border-ink p-6"
          role="status"
        >
          No logs yet. This builder hasn&apos;t shared any updates.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {logs.map((log) => (
            <li
              key={log.id}
              className="border-2 border-ink bg-white p-4"
            >
              <span className="text-sm">{log.date}</span>
              <p className="mt-1">{log.text}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
