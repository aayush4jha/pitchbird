"use client";

import { useState, useTransition } from "react";
import type { Contact, EmailStatus, GeneratedEmail } from "@/lib/types";
import {
  regenerateEmailAction,
  sendEmailAction,
  setEmailStatusAction,
  updateEmailAction,
} from "@/app/actions";
import { StatusBadge } from "./status-badge";

const NEXT_ACTION: Partial<Record<EmailStatus, { to: EmailStatus; label: string }>> = {
  draft: { to: "approved", label: "Approve" },
  approved: { to: "sent", label: "Mark sent" },
  sent: { to: "replied", label: "Mark replied" },
  replied: { to: "booked", label: "Mark booked" },
};

type Props = {
  contact: Contact;
  email: GeneratedEmail;
  index: number;
};

export function ContactEmailRow({ contact, email, index }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [subject, setSubject] = useState(email.subject);
  const [body, setBody] = useState(email.body);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();
  const [isAdvancing, startAdvancing] = useTransition();
  const [isRegenerating, startRegenerating] = useTransition();
  const [isSending, startSending] = useTransition();
  const [lastSend, setLastSend] = useState<string | null>(null);

  const next = NEXT_ACTION[email.status];

  async function copy() {
    const full = `Subject: ${email.subject}\n\n${email.body}`;
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function save() {
    setError(null);
    startSaving(async () => {
      const r = await updateEmailAction(email.id, subject, body);
      if (r.ok) {
        setEditing(false);
      } else {
        setError(r.error);
      }
    });
  }

  function cancelEdit() {
    setSubject(email.subject);
    setBody(email.body);
    setEditing(false);
    setError(null);
  }

  function advance(to: EmailStatus) {
    startAdvancing(async () => {
      const r = await setEmailStatusAction(email.id, to);
      if (!r.ok) setError(r.error);
    });
  }

  function regenerate() {
    if (!confirm("Regenerate this email? The current subject and body will be replaced.")) return;
    setError(null);
    startRegenerating(async () => {
      const r = await regenerateEmailAction(email.id);
      if (!r.ok) setError(r.error);
    });
  }

  function sendNow() {
    const confirmMsg =
      "Send this email now?\n\nIf SMTP_HOST is configured in .env.local, this sends a real email. Otherwise it's logged to the server console.";
    if (!confirm(confirmMsg)) return;
    setError(null);
    setLastSend(null);
    startSending(async () => {
      const r = await sendEmailAction(email.id);
      if (r.ok) {
        setLastSend(
          r.data.mode === "smtp"
            ? `Sent via SMTP · ${r.data.messageId}`
            : `Logged to console (no SMTP configured)`,
        );
      } else {
        setError(r.error);
      }
    });
  }

  return (
    <article className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 overflow-hidden">
      <header
        className="flex items-start justify-between gap-4 p-4 sm:p-5 cursor-pointer"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="min-w-0 flex-1">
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
            <StatusBadge status={email.status} />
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
          {!expanded && (
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-300 truncate">
              <span className="font-medium">Subject:</span> {email.subject}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-ink-500 dark:text-ink-400 shrink-0">
          <a
            href={`mailto:${contact.email}`}
            onClick={(e) => e.stopPropagation()}
            className="hover:text-brand truncate max-w-[180px]"
          >
            {contact.email}
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="hover:text-brand"
          >
            LinkedIn ↗
          </a>
        </div>
      </header>

      {expanded && (
        <div className="border-t border-ink-200 dark:border-ink-800 p-5 bg-ink-50 dark:bg-ink-950">
          <div className="mb-4 text-xs text-ink-500 dark:text-ink-400">
            <span className="font-medium text-ink-600 dark:text-ink-300">
              Signal:
            </span>{" "}
            {contact.company.recentSignal}
          </div>

          {editing ? (
            <div className="space-y-3">
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  Subject
                </span>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={isSaving}
                  className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-3 py-2 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  Body
                </span>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  disabled={isSaving}
                  className="mt-1 w-full min-h-[200px] rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 px-3 py-2 text-sm font-sans"
                />
              </label>
              {error && <p className="text-xs text-brand">{error}</p>}
              <div className="flex items-center gap-2">
                <button
                  onClick={save}
                  disabled={isSaving}
                  className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-4 py-1.5 text-xs font-medium hover:bg-brand dark:hover:bg-brand transition"
                >
                  {isSaving ? "Saving…" : "Save changes"}
                </button>
                <button
                  onClick={cancelEdit}
                  disabled={isSaving}
                  className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-4 py-1.5 text-xs hover:border-brand hover:text-brand transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <div className="text-xs uppercase tracking-wider text-ink-400 dark:text-ink-600 mb-1">
                  Subject
                </div>
                <p className="text-sm font-medium text-ink-900 dark:text-ink-50">
                  {email.subject}
                </p>
              </div>
              <div className="mb-4">
                <div className="text-xs uppercase tracking-wider text-ink-400 dark:text-ink-600 mb-1">
                  Body
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-800 dark:text-ink-100">
                  {email.body}
                </pre>
              </div>
              <div className="text-xs text-ink-500 dark:text-ink-400 pb-4 border-b border-ink-200 dark:border-ink-800">
                <span className="font-medium text-ink-600 dark:text-ink-300">
                  Hook:
                </span>{" "}
                {email.hookUsed}
              </div>

              {error && <p className="mt-3 text-xs text-brand">{error}</p>}
              {lastSend && (
                <p className="mt-3 text-xs text-emerald-600 dark:text-emerald-400">
                  {lastSend}
                </p>
              )}

              <div className="mt-4 flex items-center gap-2 flex-wrap">
                {next && (
                  <button
                    onClick={() => advance(next.to)}
                    disabled={isAdvancing}
                    className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-3 py-1.5 text-xs font-medium hover:bg-brand dark:hover:bg-brand disabled:opacity-40 transition"
                  >
                    {isAdvancing ? "…" : next.label + " →"}
                  </button>
                )}
                {(email.status === "approved" || email.status === "draft") && (
                  <button
                    onClick={sendNow}
                    disabled={isSending}
                    className="rounded-md border border-brand bg-brand/5 text-brand px-3 py-1.5 text-xs font-medium hover:bg-brand hover:text-white disabled:opacity-40 transition"
                  >
                    {isSending ? "Sending…" : "Send now"}
                  </button>
                )}
                <button
                  onClick={() => setEditing(true)}
                  className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-1.5 text-xs hover:border-brand hover:text-brand transition"
                >
                  Edit
                </button>
                <button
                  onClick={copy}
                  className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-1.5 text-xs hover:border-brand hover:text-brand transition"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
                <button
                  onClick={regenerate}
                  disabled={isRegenerating}
                  className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-1.5 text-xs hover:border-brand hover:text-brand disabled:opacity-40 transition"
                >
                  {isRegenerating ? "Regenerating…" : "Regenerate"}
                </button>
                {email.status !== "draft" && (
                  <button
                    onClick={() => advance("draft")}
                    disabled={isAdvancing}
                    className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-500 dark:text-ink-400 px-3 py-1.5 text-xs hover:text-brand hover:border-brand disabled:opacity-40 transition ml-auto"
                  >
                    Reset to draft
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </article>
  );
}
