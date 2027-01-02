"use client";

import { Award, Download, ExternalLink } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { fillCertificate, type Look } from "@/lib/certificate-fill";
import type { BuilderCertificate } from "@/lib/certificates";

const WIDTH = 1122;
const HEIGHT = 793;

const LOOKS: { id: Look; title: string }[] = [
  { id: "market-stall", title: "Market stall" },
  { id: "airmail-label", title: "Airmail label" },
];

type Props = {
  certificate: BuilderCertificate;
  builderName: string;
};

function CertificateCard({
  certificate,
  builderName,
  look,
  title,
}: Props & { look: Look; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const fill = useCallback(async () => {
    const doc = frame.current?.contentDocument;
    // Before the file arrives the frame holds an empty page.
    if (!doc?.querySelector(".name")) return;
    try {
      await fillCertificate(doc, look, certificate, builderName);
      setReady(true);
    } catch {
      setError("Could not show this certificate. Please reload the page.");
    }
  }, [look, certificate, builderName]);

  // The frame can finish loading before React listens for onLoad.
  useEffect(() => {
    const timer = setTimeout(() => void fill());
    return () => clearTimeout(timer);
  }, [fill]);

  // Shrink the full-size certificate to the width of its card.
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setScale(element.clientWidth / WIDTH));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  async function download(format: "pdf" | "png") {
    const body = frame.current?.contentDocument?.body;
    if (!body) return;

    setBusy(true);
    setError("");
    try {
      const { toPng } = await import("html-to-image");
      const options = { width: WIDTH, height: HEIGHT, pixelRatio: 2 };
      // Safari can miss the font on the first pass, so draw twice.
      await toPng(body, options);
      const png = await toPng(body, options);
      const fileName = `${certificate.certificateNumber}-${look}`;

      if (format === "png") {
        const link = document.createElement("a");
        link.download = `${fileName}.png`;
        link.href = png;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        const { jsPDF } = await import("jspdf");
        const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
        pdf.addImage(png, "PNG", 0, 0, 297, 210, undefined, "FAST");
        pdf.save(`${fileName}.pdf`);
      }
    } catch (cause) {
      console.error("Certificate download failed:", cause);
      setError("Download failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="min-w-0 rounded-2xl border border-ink/10 p-3 sm:p-4">
      <h3 className="mb-3 font-bold text-ink">{title}</h3>

      <div
        ref={box}
        className="relative aspect-[1122/793] w-full overflow-hidden rounded-lg border border-ink/10 bg-sky/30"
      >
        <iframe
          ref={frame}
          src={`/certificates/${look}.html`}
          title={`${title} certificate preview`}
          tabIndex={-1}
          scrolling="no"
          width={WIDTH}
          height={HEIGHT}
          onLoad={() => void fill()}
          className={`pointer-events-none absolute left-0 top-0 max-w-none origin-top-left border-0 ${
            ready ? "" : "opacity-0"
          }`}
          style={{ transform: `scale(${scale})` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {(["pdf", "png"] as const).map((format) => (
          <button
            key={format}
            type="button"
            disabled={!ready || busy}
            onClick={() => download(format)}
            aria-label={`Download ${title} as ${format.toUpperCase()}`}
            className="inline-flex items-center gap-2 rounded-full bg-green px-4 py-2 text-sm font-semibold text-white hover:bg-ink disabled:opacity-60"
          >
            <Download className="size-4" />
            {format.toUpperCase()}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-ink">
          {error}
        </p>
      )}
    </article>
  );
}

export default function CertificateSection({ certificate, builderName }: Props) {
  return (
    <section
      id="certificates"
      className="mb-5 scroll-mt-28 rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:p-7"
    >
      <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
        <Award className="size-5 text-green" />
        Certificates
      </h2>
      <p className="mb-6 mt-1 text-sm text-ink/70">Your accepted Build Season tasks.</p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {LOOKS.map((look) => (
          <CertificateCard
            key={look.id}
            certificate={certificate}
            builderName={builderName}
            look={look.id}
            title={look.title}
          />
        ))}
      </div>

      <h3 className="mb-3 mt-6 font-semibold text-ink">
        Accepted tasks ({certificate.tasks.length})
      </h3>
      <ul className="space-y-3">
        {certificate.tasks.map((task) => (
          <li key={task.id} className="flex items-start justify-between gap-3 text-sm">
            <div className="min-w-0">
              <p className="break-words font-medium text-ink">{task.title}</p>
              <p className="text-ink/70">{task.acceptedAt}</p>
            </div>
            <a
              href={task.proofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-green hover:underline"
            >
              Proof <ExternalLink className="size-3" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}