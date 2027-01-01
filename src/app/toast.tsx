
"use client";

import { useEffect } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

type ToastProps = {
  message: string;
  onClose: () => void;
};

export default function Toast({ message, onClose }: ToastProps) {
  // Treat authentication failures and cancelled sign-ins as errors.
  const isError =
    /couldn't|could not|cancelled|canceled|failed|went wrong|error/i.test(
      message,
    );

  // Only success notifications disappear automatically.
  useEffect(() => {
    if (isError) return;

    const timeout = window.setTimeout(onClose, 4000);

    return () => window.clearTimeout(timeout);
  }, [message, onClose, isError]);

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
      className={`toast-enter relative mx-auto flex w-full max-w-7xl items-center gap-3 border-t px-5 py-3 shadow-lg ${
        isError
          ? "border-amber-200 bg-amber-100 text-amber-950"
          : "border-white/15 bg-green text-white"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isError
            ? "bg-amber-200 text-amber-900"
            : "bg-sun text-green"
        }`}
      >
        {isError ? (
          <AlertTriangle size={20} strokeWidth={2.5} />
        ) : (
          <CheckCircle2 size={20} strokeWidth={2.5} />
        )}
      </span>

      <p className="min-w-0 flex-1 text-sm font-semibold">
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-2 ${
          isError
            ? "text-amber-900/80 hover:bg-amber-200 hover:text-amber-950 focus-visible:outline-amber-900"
            : "text-white/80 hover:bg-white/15 hover:text-white focus-visible:outline-sun"
        }`}
      >
        <X size={19} />
      </button>

      {!isError && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-toast-progress bg-sun"
        />
      )}
    </div>
  );
}
