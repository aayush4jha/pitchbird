"use client";

import { useState, useTransition } from "react";
import { saveSenderAction } from "@/app/actions";
import type { SenderProfile } from "@/lib/types";

export function SettingsForm({ initial }: { initial: SenderProfile }) {
  const [profile, setProfile] = useState<SenderProfile>(initial);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof SenderProfile>(key: K, value: SenderProfile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
    setSaved(false);
  }

  function submit() {
    setError(null);
    startTransition(async () => {
      const r = await saveSenderAction(profile);
      if (r.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else {
        setError(r.error);
      }
    });
  }

  return (
    <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-5 sm:p-7 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
        Sender profile
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" value={profile.name} onChange={(v) => update("name", v)} />
        <Field label="Role" value={profile.role} onChange={(v) => update("role", v)} />
        <Field label="Company" value={profile.company} onChange={(v) => update("company", v)} />
        <Field label="Your email" value={profile.email} onChange={(v) => update("email", v)} />
        <Field
          label="LinkedIn URL"
          value={profile.linkedinUrl}
          onChange={(v) => update("linkedinUrl", v)}
          className="sm:col-span-2"
        />
        <Field
          label="Cal.com link"
          value={profile.calLink}
          onChange={(v) => update("calLink", v)}
          className="sm:col-span-2"
        />
        <Field
          label="One-liner · what your company sells"
          value={profile.productOneLiner}
          onChange={(v) => update("productOneLiner", v)}
          multiline
          className="sm:col-span-2"
        />
      </div>

      {error && <p className="text-sm text-brand">{error}</p>}

      <div className="flex items-center justify-between pt-3 border-t border-ink-200 dark:border-ink-800">
        <p className="text-xs text-ink-500 dark:text-ink-400">
          Changes apply to new campaigns. Existing emails are not re-written.
        </p>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400">
              Saved ✓
            </span>
          )}
          <button
            onClick={submit}
            disabled={isPending}
            className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-4 py-2 text-sm font-medium hover:bg-brand dark:hover:bg-brand disabled:opacity-40 transition"
          >
            {isPending ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">
        {label}
      </span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full min-h-[70px] rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
        />
      )}
    </label>
  );
}
