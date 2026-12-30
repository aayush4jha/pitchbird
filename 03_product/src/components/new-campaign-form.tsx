"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createCampaign } from "@/app/actions";
import type { SenderProfile } from "@/lib/types";

const EXAMPLES = [
  "Series A SaaS companies in Bangalore and Mumbai, 50-200 employees, founder is hiring sales people right now",
  "Indian fintech SaaS founders at Seed or Series A, team under 100, obvious outbound pain",
  "DevTools companies in India selling to engineering teams, Series A, hiring a founding GTM engineer",
];

export function NewCampaignForm({ sender }: { sender: SenderProfile }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function submit() {
    setError(null);
    startTransition(async () => {
      const r = await createCampaign({ name, description });
      if (r.ok) {
        router.push(`/campaigns/${r.data.id}`);
      } else {
        setError(r.error);
      }
    });
  }

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6 sm:p-8">
        <label className="block">
          <span className="text-xs uppercase tracking-wider font-semibold text-ink-500 dark:text-ink-400">
            Campaign name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Bangalore Series A SaaS — Jan"
            disabled={isPending}
            className="mt-2 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-4 py-2.5 text-sm"
          />
        </label>

        <label className="block mt-5">
          <span className="text-xs uppercase tracking-wider font-semibold text-ink-500 dark:text-ink-400">
            Describe your buyer
          </span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Series A SaaS companies in Bangalore, 50–200 employees, founder hiring sales people right now…"
            disabled={isPending}
            className="mt-2 w-full min-h-[120px] rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand"
          />
        </label>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-ink-500 dark:text-ink-400 mr-1 self-center">
            Try:
          </span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setDescription(ex)}
              disabled={isPending}
              className="text-xs rounded-full border border-ink-200 dark:border-ink-800 px-3 py-1 text-ink-600 dark:text-ink-300 hover:border-brand hover:text-brand transition"
            >
              {ex.slice(0, 48)}…
            </button>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-ink-200 dark:border-ink-800">
          <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-2">
            Sending as
          </div>
          <div className="text-sm text-ink-800 dark:text-ink-100">
            <span className="font-medium">{sender.name}</span>
            <span className="text-ink-500 dark:text-ink-400"> · {sender.role} at {sender.company}</span>
          </div>
          <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
            {sender.productOneLiner}
          </p>
          <a
            href="/settings"
            className="text-xs text-brand hover:underline inline-block mt-2"
          >
            Change sender profile →
          </a>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-brand/30 bg-brand/5 p-4 text-sm text-brand">
          <strong className="font-semibold">Error:</strong> {error}
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-xs text-ink-500 dark:text-ink-400">
          Sources 10 contacts · generates 10 emails · ~$0.20 on Claude · ~15s
        </p>
        <button
          onClick={submit}
          disabled={isPending || !description.trim()}
          className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-5 py-2.5 text-sm font-medium hover:bg-brand dark:hover:bg-brand disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {isPending ? "Running pipeline…" : "Find contacts + write emails →"}
        </button>
      </div>
    </div>
  );
}
