"use client";

import { useState, useTransition } from "react";
import { pollInboxAction } from "@/app/actions";
import type { StoredReply } from "@/lib/replies/queries";

const INTENT_STYLES: Record<string, string> = {
  interested:
    "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
  not_interested:
    "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900",
  unsubscribe:
    "bg-ink-100 dark:bg-ink-900 text-ink-500 dark:text-ink-500 border-ink-200 dark:border-ink-800",
  out_of_office:
    "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900",
  forward_internal:
    "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900",
  other:
    "bg-ink-100 dark:bg-ink-900 text-ink-600 dark:text-ink-300 border-ink-200 dark:border-ink-800",
};

export function RepliesPanel({ replies }: { replies: StoredReply[] }) {
  const [isPolling, startPolling] = useTransition();
  const [pollResult, setPollResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function poll() {
    setPollResult(null);
    setError(null);
    startPolling(async () => {
      const r = await pollInboxAction();
      if (r.ok) {
        setPollResult(
          `Checked ${r.data.checked} · matched ${r.data.matched} · classified ${r.data.classified} · $${r.data.costUsd.toFixed(4)}`,
        );
      } else {
        setError(r.error);
      }
    });
  }

  return (
    <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            Replies
          </h2>
          <p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">
            IMAP poll · classified by Claude Haiku · auto-advances email status
          </p>
        </div>
        <button
          onClick={poll}
          disabled={isPolling}
          className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-1.5 text-xs hover:border-brand hover:text-brand disabled:opacity-40 transition"
        >
          {isPolling ? "Polling inbox…" : "Poll inbox now"}
        </button>
      </div>

      {pollResult && (
        <p className="mb-3 text-xs text-emerald-600 dark:text-emerald-400">
          {pollResult}
        </p>
      )}
      {error && <p className="mb-3 text-xs text-brand">{error}</p>}

      {replies.length === 0 ? (
        <p className="text-sm text-ink-500 dark:text-ink-400 py-8 text-center">
          No replies yet. Send some emails, wait, then click <em>Poll inbox now</em>.
        </p>
      ) : (
        <ul className="divide-y divide-ink-200 dark:divide-ink-800 -mx-6">
          {replies.map((r) => (
            <li key={r.id} className="px-6 py-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-ink-900 dark:text-ink-50 truncate">
                      {r.fromEmail}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                        INTENT_STYLES[r.intent] ?? INTENT_STYLES.other
                      }`}
                    >
                      {r.intent.replace(/_/g, " ")}
                    </span>
                    {r.bookingCue && (
                      <span className="inline-flex items-center rounded-full border border-brand bg-brand/10 text-brand px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider">
                        Booking cue
                      </span>
                    )}
                    <span className="text-xs text-ink-400 dark:text-ink-600 monoshine">
                      {new Date(r.receivedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-700 dark:text-ink-200">
                    {r.summary}
                  </p>
                </div>
              </div>

              <details className="mt-3">
                <summary className="text-xs text-ink-500 dark:text-ink-400 cursor-pointer hover:text-brand">
                  Show original reply + suggested response
                </summary>
                <div className="mt-2 space-y-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">
                      Reply text
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-ink-700 dark:text-ink-200 bg-ink-50 dark:bg-ink-950 rounded p-3 max-h-48 overflow-auto">
                      {r.body}
                    </pre>
                  </div>
                  {r.suggestedReply && (
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">
                        Suggested reply (from Claude)
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs text-ink-800 dark:text-ink-100 bg-brand/5 border border-brand/20 rounded p-3">
                        {r.suggestedReply}
                      </pre>
                    </div>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
