"use client";

import { useState, useTransition } from "react";
import { runCampaign } from "@/app/actions";
import type { CampaignResult } from "@/lib/types";
import { defaultSender } from "@/lib/sender-profile";

const EXAMPLES = [
  "Series A SaaS companies in Bangalore and Mumbai, 50-200 employees, founder is hiring sales people right now",
  "Indian fintech SaaS founders at Seed or Series A, team under 100, obvious outbound pain",
  "DevTools companies in India selling to engineering teams, Series A, hiring a founding GTM engineer",
];

type Props = {
  onResult: (result: CampaignResult | null) => void;
  onError: (error: string | null) => void;
};

export function IcpForm({ onResult, onError }: Props) {
  const [description, setDescription] = useState("");
  const [senderName, setSenderName] = useState(defaultSender.name);
  const [senderCompany, setSenderCompany] = useState(defaultSender.company);
  const [senderOneLiner, setSenderOneLiner] = useState(
    defaultSender.productOneLiner,
  );
  const [isPending, startTransition] = useTransition();

  function fill(ex: string) {
    setDescription(ex);
  }

  function submit() {
    onError(null);
    onResult(null);
    startTransition(async () => {
      const r = await runCampaign(description, {
        name: senderName,
        company: senderCompany,
        productOneLiner: senderOneLiner,
      });
      if (r.ok) {
        onResult(r.result);
      } else {
        onError(r.error);
      }
    });
  }

  return (
    <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6 sm:p-8">
      <div className="mb-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
          Step 1 · Describe your buyer
        </h2>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
          Plain English. No filters, no dropdowns, no CSV uploads.
        </p>
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Series A SaaS companies in Bangalore, 50–200 employees, founder hiring sales people right now…"
        className="w-full min-h-[120px] rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-4 py-3 text-ink-900 dark:text-ink-50 placeholder:text-ink-400 dark:placeholder:text-ink-600 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand"
        disabled={isPending}
      />

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-xs text-ink-500 dark:text-ink-400 mr-1 self-center">
          Try:
        </span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => fill(ex)}
            disabled={isPending}
            className="text-xs rounded-full border border-ink-200 dark:border-ink-800 px-3 py-1 text-ink-600 dark:text-ink-300 hover:border-brand hover:text-brand transition"
          >
            {ex.slice(0, 48)}…
          </button>
        ))}
      </div>

      <details className="mt-6 group">
        <summary className="cursor-pointer text-xs font-medium uppercase tracking-wider text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-50">
          Sender profile · who is this coming from
        </summary>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs text-ink-500 dark:text-ink-400">Your name</span>
            <input
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
              disabled={isPending}
            />
          </label>
          <label className="block">
            <span className="text-xs text-ink-500 dark:text-ink-400">Company</span>
            <input
              value={senderCompany}
              onChange={(e) => setSenderCompany(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
              disabled={isPending}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs text-ink-500 dark:text-ink-400">
              One-liner · what you sell
            </span>
            <input
              value={senderOneLiner}
              onChange={(e) => setSenderOneLiner(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
              disabled={isPending}
            />
          </label>
        </div>
      </details>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-ink-500 dark:text-ink-400">
          v0 sources from a hand-picked Indian B2B pool. Apollo + Proxycurl in week 2.
        </p>
        <button
          onClick={submit}
          disabled={isPending || !description.trim()}
          className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-5 py-2.5 text-sm font-medium hover:bg-brand dark:hover:bg-brand disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {isPending ? "Sourcing + writing…" : "Find contacts + write emails →"}
        </button>
      </div>
    </section>
  );
}
