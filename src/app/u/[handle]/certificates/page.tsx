
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuilder } from "@/lib/data";
import { getSampleAcceptedTasks } from "@/lib/sample-data";
import CertificateSection from "../certificate-section";

export const instant = false;

type Props = {
  params: Promise<{ handle: string }>;
};

export default function CertificatesPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-sky px-5 py-10">
          <p className="text-sm text-ink/70">
            Loading certificates...
          </p>
        </main>
      }
    >
      <CertificatesContent params={params} />
    </Suspense>
  );
}

async function CertificatesContent({ params }: Props) {
  const { handle } = await params;
  const builder = await getBuilder(handle);

  if (!builder) {
    notFound();
  }

  const acceptedTasks = getSampleAcceptedTasks(builder.handle);

  if (acceptedTasks.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen w-full bg-sky px-5 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1800px]">
        <Link
          href={`/u/${builder.handle}`}
          className="mb-6 inline-flex items-center rounded-full border border-green/20 bg-white px-5 py-3 text-sm font-bold text-green transition hover:bg-green hover:text-white"
        >
          &larr; Back to profile
        </Link>

        <header className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green/70">
            Ship Streak
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Your certificates
          </h1>
          <p className="mt-2 text-sm text-ink/70">
            Certificates for accepted contributions by {builder.name}.
          </p>
        </header>

        <CertificateSection
          builderName={builder.name}
          tasks={acceptedTasks}
        />
      </div>
    </main>
  );
}
