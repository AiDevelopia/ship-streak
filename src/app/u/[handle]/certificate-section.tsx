
"use client";

import { useRef, useState } from "react";
import { Award, Download, ExternalLink } from "lucide-react";
import { getCertificatesForBuilder } from "@/lib/certificates";

type Props = {
  builderHandle: string;
  builderName: string;
};

type Design = "market-stall" | "airmail-label";
type NameLength = "short" | "mid" | "long";

export default function CertificateSection({
  builderHandle,
  builderName,
}: Props) {
  const certificates = getCertificatesForBuilder(builderHandle);
  const [design, setDesign] = useState<Design>("market-stall");
  const [nameLength, setNameLength] = useState<NameLength>("short");
  const [downloading, setDownloading] = useState(false);
  const previewRef = useRef<HTMLIFrameElement>(null);

  if (!certificates.length) return null;

  const certificate = certificates[0];
  const tasks = certificate.tasks.slice(0, 6);

  const template = `/certificates/${design}-${nameLength}.html`;

  async function downloadCertificate() {
    const frame = previewRef.current;

    if (!frame?.contentDocument) {
      alert("Please wait for the certificate preview to load.");
      return;
    }

    setDownloading(true);

    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const frameDocument = frame.contentDocument;

      await frameDocument.fonts.ready;

      const canvas = await html2canvas(frameDocument.documentElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        windowWidth: 1122,
        windowHeight: 793,
      });

      const image = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(image, "PNG", 0, 0, 297, 210);
      pdf.save(`${builderHandle}-certificate.pdf`);
    } catch (error) {
      console.error("Certificate download failed:", error);
      alert("Unable to download the certificate. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  async function downloadPng() {
    const frame = previewRef.current;

    if (!frame?.contentDocument) {
      alert("Please wait for the certificate preview to load.");
      return;
    }

    setDownloading(true);

    try {
      const html2canvas = (await import("html2canvas")).default;

      await frame.contentDocument.fonts.ready;

      const canvas = await html2canvas(
        frame.contentDocument.documentElement,
        {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          windowWidth: 1122,
          windowHeight: 793,
        },
      );

      const link = document.createElement("a");
      link.download = `${builderHandle}-certificate.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("Certificate PNG download failed:", error);
      alert("Unable to download the certificate. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section id="certificates" className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Award className="size-5" />
            Certificates
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your accepted Build Season tasks.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={downloadCertificate}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
          >
            <Download className="size-4" />
            Download PDF
          </button>

          <button
            type="button"
            onClick={downloadPng}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50"
          >
            Download PNG
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium">Choose certificate design</p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDesign("market-stall")}
            className={`rounded-lg border px-4 py-2 text-sm ${
              design === "market-stall"
                ? "border-green-600 bg-green-50 text-green-700"
                : "border-border"
            }`}
          >
            Market Stall
          </button>

          <button
            type="button"
            onClick={() => setDesign("airmail-label")}
            className={`rounded-lg border px-4 py-2 text-sm ${
              design === "airmail-label"
                ? "border-green-600 bg-green-50 text-green-700"
                : "border-border"
            }`}
          >
            Airmail Label
          </button>
        </div>

        <p className="text-sm font-medium">Choose name layout</p>

        <div className="flex flex-wrap gap-2">
          {(["short", "mid", "long"] as const).map((length) => (
            <button
              key={length}
              type="button"
              onClick={() => setNameLength(length)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                nameLength === length
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-border"
              }`}
            >
              {length === "short"
                ? "Short"
                : length === "mid"
                  ? "Medium"
                  : "Very Long"}
            </button>
          ))}
        </div>
      </div>

      <iframe
  ref={previewRef}
  src={template}
  title="Certificate preview"
  className="block h-full w-full border-0"
  onLoad={(event) => {
    const certificateDocument =
      event.currentTarget.contentDocument;

    const nameElement =
      certificateDocument?.querySelector(".name");

    if (nameElement) {
      nameElement.textContent = builderName;
    }
  }}
/>

      <div className="rounded-xl border p-4">
        <h3 className="mb-3 font-semibold">
          Accepted tasks ({tasks.length})
        </h3>

        <div className="space-y-3">
          {tasks.map((task, index) => (
            <div
              key={task.id}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <div>
                <p className="font-medium">
                  {index + 1}. {task.title}
                </p>
                <p className="text-muted-foreground">
                  {task.acceptedAt}
                </p>
              </div>

              <a
                href={task.proofUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-green-700 hover:underline"
              >
                Proof <ExternalLink className="size-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
