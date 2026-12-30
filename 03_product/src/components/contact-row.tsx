"use client";

import { useState } from "react";
import type { Contact, GeneratedEmail } from "@/lib/types";

type Props = {
  contact: Contact;
  email: GeneratedEmail | undefined;
  index: number;
};

export function ContactRow({ contact, email, index }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!email) return;
    const full = `Subject: ${email.subject}\n\n${email.body}`;
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <article className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 overflow-hidden">
      <header className="flex items-start justify-between gap-4 p-5 border-b border-ink-200 dark:border-ink-800">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-xs monoshine text-ink-400 dark:text-ink-600">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-base font-semibold text-ink-900 dark:text-ink-50">
              {contact.firstName} {contact.lastName}
            </h3>
            <span className="text-sm text-ink-500 dark:text-ink-400">
              · {contact.title}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2 flex-wrap text-sm">
            <span className="font-medium text-ink-800 dark:text-ink-100">
              {contact.company.name}
            </span>
            <span className="text-xs text-ink-400">·</span>
            <span className="text-xs text-ink-500 dark:text-ink-400">
              {contact.company.city} · {contact.company.stage} ·{" "}
              {contact.company.employeeCount} employees
            </span>
          </div>
          <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">
            <span className="font-medium text-ink-600 dark:text-ink-300">
              Signal:
            </span>{" "}
            {contact.company.recentSignal}
          </p>
        </div>

        <div className="flex flex-col items-end gap-1 text-xs text-ink-500 dark:text-ink-400 shrink-0">
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-brand truncate max-w-[180px]"
          >
            {contact.email}
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand"
          >
            LinkedIn ↗
          </a>
        </div>
      </header>

      {email ? (
        <div className="p-5 bg-ink-50 dark:bg-ink-950">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs uppercase tracking-wider text-ink-400 dark:text-ink-600">
              Subject
            </div>
            <button
              onClick={copy}
              className="text-xs rounded border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-2.5 py-1 text-ink-600 dark:text-ink-300 hover:text-brand hover:border-brand transition"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
          <p className="text-sm font-medium text-ink-900 dark:text-ink-50 mb-4">
            {email.subject}
          </p>

          <div className="text-xs uppercase tracking-wider text-ink-400 dark:text-ink-600 mb-2">
            Body
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-800 dark:text-ink-100">
            {email.body}
          </pre>

          <div className="mt-4 pt-3 border-t border-ink-200 dark:border-ink-800 text-xs text-ink-500 dark:text-ink-400">
            <span className="font-medium text-ink-600 dark:text-ink-300">
              Hook:
            </span>{" "}
            {email.hookUsed}
          </div>
        </div>
      ) : (
        <div className="p-5 bg-ink-50 dark:bg-ink-950">
          <div className="h-3 w-3/4 rounded shimmer mb-2" />
          <div className="h-3 w-full rounded shimmer mb-2" />
          <div className="h-3 w-5/6 rounded shimmer" />
        </div>
      )}
    </article>
  );
}
