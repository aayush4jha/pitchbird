"use client";

import { useState } from "react";
import { IcpForm } from "@/components/icp-form";
import { Results } from "@/components/results";
import type { CampaignResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<CampaignResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink-200 dark:border-ink-800">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-6 h-6 rounded-sm bg-brand" aria-hidden />
            <span className="font-semibold tracking-tight text-ink-900 dark:text-ink-50">
              Pitchbird
            </span>
            <span className="hidden sm:inline text-xs text-ink-400 dark:text-ink-500 ml-1">
              v0 · internal
            </span>
          </div>
          <a
            href="https://github.com/aayush4jha/pitchbird"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-ink-500 dark:text-ink-400 hover:text-brand"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10 sm:py-14">
        <div className="mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 max-w-3xl">
            Paste your ICP.{" "}
            <span className="text-ink-500 dark:text-ink-400">
              Get verified contacts and personalized emails.
            </span>
          </h1>
          <p className="mt-3 text-ink-500 dark:text-ink-400 max-w-2xl">
            One screen. Plain English in, send-ready outbound out. No templates,
            no filters, no mail merge. Built for Indian B2B.
          </p>
        </div>

        <div className="space-y-6">
          <IcpForm onResult={setResult} onError={setError} />

          {error && (
            <div className="rounded-lg border border-brand/30 bg-brand/5 p-4 text-sm text-brand">
              <strong className="font-semibold">Error:</strong> {error}
            </div>
          )}

          {result && <Results result={result} />}
        </div>

        <footer className="mt-20 pt-8 border-t border-ink-200 dark:border-ink-800 text-xs text-ink-400 dark:text-ink-600 flex items-center justify-between">
          <span>Built in Surat · 2027</span>
          <span className="monoshine">
            Mock pool: 12 contacts · Apollo + Proxycurl wire in week 2
          </span>
        </footer>
      </div>
    </main>
  );
}
