import type { EmailStatus } from "@/lib/types";

const STYLES: Record<EmailStatus, string> = {
  draft:
    "bg-ink-100 dark:bg-ink-900 text-ink-600 dark:text-ink-300 border-ink-200 dark:border-ink-800",
  approved:
    "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900",
  sent:
    "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900",
  replied:
    "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-900",
  booked:
    "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
  bounced:
    "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900",
  unsubscribed:
    "bg-ink-100 dark:bg-ink-900 text-ink-500 dark:text-ink-500 border-ink-200 dark:border-ink-800",
};

const LABELS: Record<EmailStatus, string> = {
  draft: "Draft",
  approved: "Approved",
  sent: "Sent",
  replied: "Replied",
  booked: "Booked",
  bounced: "Bounced",
  unsubscribed: "Unsubscribed",
};

export function StatusBadge({ status }: { status: EmailStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
