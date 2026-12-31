
"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

type ToastProps = {
  message: string;
  onClose: () => void;
};

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onClose, 4000);

    return () => window.clearTimeout(timeout);
  }, [message, onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="toast-enter relative mx-auto flex w-full max-w-7xl items-center gap-3 border-t border-white/15 bg-green px-5 py-3 text-white shadow-lg"
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sun text-green"
      >
        <CheckCircle2 size={20} strokeWidth={2.5} />
      </span>

      <p className="min-w-0 flex-1 text-sm font-semibold">
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-sun"
      >
        <X size={19} />
      </button>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-toast-progress bg-sun"
      />
    </div>
  );
}
