
"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { SampleAcceptedTask } from "@/lib/sample-data";

type CertificateSectionProps = {
  builderName: string;
  tasks: SampleAcceptedTask[];
};

type CertificateDesignProps = {
  builderName: string;
  tasks: SampleAcceptedTask[];
};

const DISCLAIMER =
  "Issued by the Developia community. Not an accredited qualification.";

function formatDate(date: string) {
  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getLatestDate(tasks: SampleAcceptedTask[]) {
  const sorted = [...tasks].sort(
    (a, b) =>
      new Date(b.acceptedAt).getTime() -
      new Date(a.acceptedAt).getTime(),
  );

  return sorted[0]?.acceptedAt ?? new Date().toISOString().slice(0, 10);
}

function ProofLink({ url }: { url: string }) {
  let hostname = url;

  try {
    hostname = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    // Keep the original URL if it cannot be parsed.
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="break-all font-semibold underline underline-offset-2"
    >
      {hostname}
    </a>
  );
}

function ParcelIcon({ number }: { number: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="h-12 w-12"
      fill="none"
    >
      <path
        d="M8 19 32 7l24 12v27L32 58 8 46V19Z"
        fill="#FFC24B"
        stroke="#10241A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="m8 19 24 13 24-13M32 32v26M20 13l24 13"
        stroke="#10241A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M25 11v14l7 4 7-4V11"
        stroke="#10241A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="45"
        textAnchor="middle"
        fontSize="11"
        fontWeight="900"
        fill="#10241A"
      >
        {number}
      </text>
    </svg>
  );
}

function TaskList({
  tasks,
  color = "#0F5132",
}: {
  tasks: SampleAcceptedTask[];
  color?: string;
}) {
  return (
    <div className="mt-5 grid gap-2 text-left">
      {tasks.slice(0, 6).map((task, index) => (
        <div
          key={task.id}
          className="flex min-w-0 items-start gap-3 border-b border-black/10 pb-2"
        >
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black"
            style={{
              backgroundColor: color,
              color: "#ffffff",
            }}
          >
            {index + 1}
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-snug text-[#10241A]">
              {task.title}
            </p>
            <p className="mt-1 text-[10px] text-[#10241A]/65">
              Accepted {formatDate(task.acceptedAt)}
            </p>
            <p className="mt-1 text-[10px] text-[#10241A]/65">
              Proof: <ProofLink url={task.proofUrl} />
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ClassicCertificate({
  builderName,
  tasks,
}: CertificateDesignProps) {
  const latestDate = getLatestDate(tasks);
  const certificateNumber = tasks[0]?.certificateNumber ?? "S1-000";

  return (
    <div
      className="relative flex aspect-[297/210] w-full flex-col overflow-hidden p-[5%] text-center text-[#10241A]"
      style={{
        backgroundColor: "#CFE8F3",
        backgroundImage:
          "radial-gradient(circle at 10px 0, transparent 10px, #CFE8F3 10.5px)",
        backgroundSize: "20px 20px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div className="absolute inset-[2.5%] border-[2px] border-[#0F5132]" />
      <div className="absolute inset-[3.5%] border border-[#0F5132]/40" />

      <div className="relative z-10 flex h-full flex-col items-center justify-between">
        <div className="flex w-full items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-[#0F5132] sm:text-xs">
          <span>Developia Community</span>
          <span>Build Season 01</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-[#FFC24B] text-xl font-black text-[#0F5132] sm:size-16 sm:text-2xl">
            S
          </div>

          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#0F5132] sm:text-xs">
            Certificate of Contribution
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F5132] sm:text-4xl">
            Shipped!
          </h2>

          <p className="mt-2 text-[9px] text-[#10241A]/70 sm:text-sm">
            This certificate is proudly presented to
          </p>

          <h3 className="mt-2 max-w-full break-words text-xl font-bold sm:text-3xl">
            {builderName}
          </h3>

          <div className="mt-2 h-[2px] w-2/3 bg-[#F08A4B]" />

          <p className="mt-2 max-w-[85%] text-[9px] leading-relaxed sm:text-xs">
            In recognition of meaningful contributions, consistent building,
            and accepted work in the Ship Streak community.
          </p>
        </div>

        <div className="grid w-full grid-cols-3 items-center gap-2">
          <div className="flex flex-col items-center">
            <ParcelIcon number={1} />
            <p className="mt-1 text-[9px] font-bold uppercase text-[#0F5132] sm:text-xs">
              {tasks.length} accepted
            </p>
            <p className="text-[8px] text-[#10241A]/65 sm:text-[10px]">
              Contributions
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="rounded-full border-2 border-[#0F5132] px-3 py-2 text-[9px] font-black uppercase tracking-widest text-[#0F5132] sm:px-5 sm:text-xs">
              Verified
            </div>
            <p className="mt-2 text-[8px] text-[#10241A]/65 sm:text-[10px]">
              Community record
            </p>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-[9px] font-bold uppercase text-[#0F5132] sm:text-xs">
              {formatDate(latestDate)}
            </p>
            <p className="mt-1 text-[8px] text-[#10241A]/65 sm:text-[10px]">
              Issue date
            </p>
          </div>
        </div>

        <div className="w-full border-t-2 border-[#0F5132] pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[8px] text-[#10241A]/75 sm:text-[10px]">
            <span>Certificate No: {certificateNumber}</span>
            <span>SHIP STREAK · DEVELOPia</span>
          </div>
          <p className="mt-1 text-[7px] text-[#10241A]/65 sm:text-[9px]">
            {DISCLAIMER}
          </p>
        </div>
      </div>
    </div>
  );
}

function ModernCertificate({
  builderName,
  tasks,
}: CertificateDesignProps) {
  const latestDate = getLatestDate(tasks);
  const certificateNumber = tasks[0]?.certificateNumber ?? "S1-000";

  return (
    <div
      className="relative flex aspect-[297/210] w-full flex-col overflow-hidden bg-white p-[5%] text-[#10241A]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <div className="absolute left-0 top-0 flex h-[7px] w-full">
        <div className="w-1/2 bg-[#0F5132]" />
        <div className="w-1/4 bg-[#FFC24B]" />
        <div className="w-1/4 bg-[#F08A4B]" />
      </div>

      <div className="absolute inset-[3%] border border-[#0F5132]/25" />

      <div className="relative z-10 flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-[#0F5132]/20 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-[#0F5132] text-lg font-black text-white">
              S
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-[#0F5132]">
                Ship Streak
              </p>
              <p className="text-[8px] uppercase tracking-wider text-[#10241A]/60">
                Developia Community
              </p>
            </div>
          </div>

          <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#0F5132] sm:text-xs">
            Season 01 · Certificate
          </p>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-4 py-4">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#F08A4B] sm:text-xs">
              Recognition of work
            </p>

            <h2 className="mt-2 text-2xl font-black leading-tight text-[#0F5132] sm:text-4xl">
              Contribution
              <br />
              Certificate
            </h2>

            <p className="mt-3 text-[9px] text-[#10241A]/65 sm:text-sm">
              Presented to
            </p>

            <h3 className="mt-1 break-words text-xl font-black sm:text-3xl">
              {builderName}
            </h3>

            <p className="mt-2 max-w-md text-[9px] leading-relaxed text-[#10241A]/75 sm:text-xs">
              For building, contributing, and shipping accepted work as part
              of the Ship Streak community.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#CFE8F3] px-3 py-1 text-[8px] font-bold text-[#0F5132] sm:text-[10px]">
                {tasks.length} accepted contributions
              </span>
              <span className="rounded-full bg-[#FFF1C9] px-3 py-1 text-[8px] font-bold text-[#10241A] sm:text-[10px]">
                Build Season 01
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center rounded-xl bg-[#F5F8F5] p-3 sm:p-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[9px] font-black uppercase tracking-wider text-[#0F5132] sm:text-xs">
                Shipped work
              </p>
              <span className="rounded-full bg-[#FFC24B] px-2 py-1 text-[8px] font-black text-[#10241A]">
                {tasks.length} / 6
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {tasks.slice(0, 6).map((task, index) => (
                <div
                  key={task.id}
                  className="flex aspect-square flex-col items-center justify-center rounded-lg border border-[#0F5132]/15 bg-white p-1"
                >
                  <span className="text-xl font-black text-[#0F5132] sm:text-3xl">
                    ✓
                  </span>
                  <span className="mt-1 text-[7px] font-bold text-[#10241A]/65 sm:text-[9px]">
                    #{index + 1}
                  </span>
                </div>
              ))}
              {Array.from(
                { length: Math.max(0, 6 - tasks.length) },
                (_, index) => (
                  <div
                    key={`empty-${index}`}
                    className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-[#0F5132]/20 text-lg text-[#0F5132]/25"
                  >
                    +
                  </div>
                ),
              )}
            </div>

            <p className="mt-3 text-[8px] leading-relaxed text-[#10241A]/65 sm:text-[10px]">
              Each mark represents an accepted contribution recorded for this
              builder.
            </p>
          </div>
        </div>

        <footer className="grid grid-cols-[1fr_auto] items-end gap-3 border-t border-[#0F5132]/20 pt-3">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-[8px] sm:text-[10px]">
              <p>
                <span className="font-bold text-[#0F5132]">Issued:</span>{" "}
                {formatDate(latestDate)}
              </p>
              <p className="break-all">
                <span className="font-bold text-[#0F5132]">Certificate:</span>{" "}
                {certificateNumber}
              </p>
            </div>
            <p className="mt-2 text-[7px] leading-relaxed text-[#10241A]/60 sm:text-[9px]">
              {DISCLAIMER}
            </p>
          </div>

          <div className="rounded-lg border-2 border-[#0F5132] px-3 py-2 text-center text-[8px] font-black uppercase tracking-widest text-[#0F5132] sm:text-[10px]">
            Shipped
            <br />
            ✓
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function CertificateSection({
  builderName,
  tasks,
}: CertificateSectionProps) {
  const firstCertificate = useRef<HTMLDivElement>(null);
  const secondCertificate = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState<string | null>(null);

  const acceptedTasks = tasks.slice(0, 6);

  if (acceptedTasks.length === 0) {
    return null;
  }

  async function downloadCertificate(
    element: HTMLDivElement | null,
    designName: string,
    format: "png" | "pdf",
  ) {
    if (!element || downloading) return;

    setDownloading(`${designName}-${format}`);

    try {
      const canvas = await html2canvas(element, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const image = canvas.toDataURL("image/png", 1);

      const safeName = builderName
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase();

      const filename = `ship-streak-${safeName}-${designName}`;

      if (format === "png") {
        const link = document.createElement("a");
        link.href = image;
        link.download = `${filename}.png`;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        const pdf = new jsPDF({
          orientation: "landscape",
          unit: "mm",
          format: "a4",
          compress: true,
        });

        pdf.addImage(image, "PNG", 0, 0, 297, 210);
        pdf.save(`${filename}.pdf`);
      }
    } catch (error) {
      console.error("Certificate download failed:", error);
      window.alert(
        "Sorry, the certificate could not be downloaded. Please try again.",
      );
    } finally {
      setDownloading(null);
    }
  }

  function DownloadButtons({
    elementRef,
    designName,
  }: {
    elementRef: React.RefObject<HTMLDivElement | null>;
    designName: string;
  }) {
    return (
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={downloading !== null}
          onClick={() =>
            downloadCertificate(elementRef.current, designName, "pdf")
          }
          className="flex-1 rounded-full bg-[#0F5132] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0b3e26] disabled:cursor-wait disabled:opacity-60"
        >
          {downloading === `${designName}-pdf`
            ? "Preparing PDF..."
            : "Download PDF"}
        </button>

        <button
          type="button"
          disabled={downloading !== null}
          onClick={() =>
            downloadCertificate(elementRef.current, designName, "png")
          }
          className="flex-1 rounded-full border border-[#0F5132]/30 bg-white px-4 py-3 text-sm font-bold text-[#0F5132] transition hover:bg-[#CFE8F3] disabled:cursor-wait disabled:opacity-60"
        >
          {downloading === `${designName}-png`
            ? "Preparing PNG..."
            : "Download PNG"}
        </button>
      </div>
    );
  }

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-2">
        <article className="min-w-0">
          <div className="mb-3">
            <h2 className="text-lg font-extrabold text-ink">
              Design 1 · Classic
            </h2>
            <p className="text-sm text-ink/65">
              Sky blue, green and yellow certificate.
            </p>
          </div>

          <div
            ref={firstCertificate}
            className="w-full overflow-hidden rounded-sm shadow-xl"
          >
            <ClassicCertificate
              builderName={builderName}
              tasks={acceptedTasks}
            />
          </div>

          <DownloadButtons
            elementRef={firstCertificate}
            designName="classic"
          />
        </article>

        <article className="min-w-0">
          <div className="mb-3">
            <h2 className="text-lg font-extrabold text-ink">
              Design 2 · Modern
            </h2>
            <p className="text-sm text-ink/65">
              Clean white certificate with contribution stamps.
            </p>
          </div>

          <div
            ref={secondCertificate}
            className="w-full overflow-hidden rounded-sm shadow-xl"
          >
            <ModernCertificate
              builderName={builderName}
              tasks={acceptedTasks}
            />
          </div>

          <DownloadButtons
            elementRef={secondCertificate}
            designName="modern"
          />
        </article>
      </div>

      <div className="mt-10 rounded-2xl border border-green/15 bg-white p-5">
        <h3 className="text-base font-bold text-ink">
          Accepted contributions
        </h3>
        <TaskList tasks={acceptedTasks} />
      </div>
    </section>
  );
}
