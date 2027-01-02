
"use client";

import {
  useState,
  useTransition,
  type ClipboardEvent,
  type SubmitEvent,
} from "react";
import type { Builder, Log } from "@/lib/types";
import { postLog } from "./actions";

interface PostLogFormProps {
  initialLogs: Log[];
  builders: Builder[];
}

export default function PostLogForm({
  initialLogs,
  builders,
}: PostLogFormProps) {
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [postedLogs, setPostedLogs] = useState<Log[]>([]);
  const [pending, startTransition] = useTransition();

  const builderNames = new Map(
    builders.map((builder) => [builder.handle, builder.name])
  );

  function handleTextChange(value: string) {
    setText(value);

    if (error) {
      setError("");
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pastedText = event.clipboardData.getData("text");
    const input = event.currentTarget;

    const start = input.selectionStart ?? text.length;
    const end = input.selectionEnd ?? text.length;

    const nextText =
      text.slice(0, start) + pastedText + text.slice(end);

    if (nextText.length > 280) {
      event.preventDefault();
      setError("Your log must be 280 characters or fewer.");
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Please enter what you built today.");
      return;
    }

    if (trimmedText.length > 280) {
      setError("Your log must be 280 characters or fewer.");
      return;
    }

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      try {
        const result = await postLog(formData);
        if (!result.ok) {
          setError(result.error);
          return;
        }

        const newLog: Log = { id: crypto.randomUUID(), ...result.log };
        setPostedLogs((currentLogs) => [newLog, ...currentLogs]);
        setText("");
        setLink("");
        setError("");
      } catch {
        setError("Your log wasn't saved. Please try again.");
      }
    });
  }

  return (
    <div className="mt-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 border-2 border-ink bg-white p-4 sm:p-6"
      >
        <div>
          <label htmlFor="log-text" className="block font-bold">
            What did you build today?
          </label>

          <input
            id="log-text"
            name="text"
            type="text"
            value={text}
            onChange={(event) => handleTextChange(event.target.value)}
            onPaste={handlePaste}
            maxLength={280}
            placeholder="Share one thing you worked on..."
            aria-describedby="character-count"
            aria-invalid={Boolean(error)}
            className="mt-2 w-full min-w-0 border-2 border-ink bg-white px-3 py-3 text-base"
          />

          <p
            id="character-count"
            className="mt-2 text-right text-sm"
            aria-live="polite"
          >
            {text.length}/280 characters
          </p>
        </div>

        <div>
          <label htmlFor="log-link" className="block font-bold">
            Link <span className="font-normal">(optional)</span>
          </label>

          <input
            id="log-link"
            name="link"
            type="url"
            value={link}
            onChange={(event) => setLink(event.target.value)}
            placeholder="https://example.com"
            className="mt-2 w-full min-w-0 border-2 border-ink bg-white px-3 py-3 text-base"
          />
        </div>

        {error && (
          <p role="alert" className="font-bold text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full border-2 border-ink bg-sun px-6 py-3 font-bold hover:opacity-90 disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Posting..." : "Post log"}
        </button>
      </form>

      {postedLogs.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold">Your new logs</h2>

          <ul className="mt-4 space-y-3">
            {postedLogs.map((log) => (
              <li
                key={log.id}
                className="border-2 border-ink bg-white p-4"
              >
                <p className="font-bold">You</p>
                <p className="mt-1">{log.text}</p>
                <p className="mt-2 text-sm">{log.date}</p>

                {log.link && (
                  <a
                    href={log.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block break-all font-bold underline"
                  >
                    View link
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Sample activity</h2>

        {initialLogs.length === 0 ? (
          <p className="mt-4">No sample logs yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {initialLogs.map((log) => (
              <li
                key={log.id}
                className="border-2 border-ink bg-white p-4"
              >
                <p className="font-bold">
                  {builderNames.get(log.handle) ?? log.handle}
                </p>

                <p className="mt-1">{log.text}</p>
                <p className="mt-2 text-sm">{log.date}</p>

                {log.link && (
                  <a
                    href={log.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block break-all font-bold underline"
                  >
                    View link
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
