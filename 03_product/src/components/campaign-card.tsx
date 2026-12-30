import Link from "next/link";
import type { CampaignWithStats } from "@/lib/types";

function timeAgo(iso: string): string {
  const then = new Date(iso + "Z").getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso + "Z").toLocaleDateString();
}

export function CampaignCard({ c }: { c: CampaignWithStats }) {
  return (
    <Link
      href={`/campaigns/${c.id}`}
      className="group rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-5 hover:border-brand hover:shadow-sm transition block"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-ink-900 dark:text-ink-50 truncate group-hover:text-brand transition">
            {c.name}
          </h3>
          <p className="mt-1 text-xs text-ink-500 dark:text-ink-400 line-clamp-2">
            {c.description}
          </p>
        </div>
        <span className="text-xs text-ink-400 dark:text-ink-600 shrink-0 monoshine">
          {timeAgo(c.createdAt)}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-3 border-t border-ink-200 dark:border-ink-800">
        <Stat label="Contacts" value={c.contactCount} />
        <Stat label="Emails" value={c.emailCount} />
        <Stat label="Sent" value={c.sentCount} />
        <Stat
          label="Booked"
          value={c.bookedCount}
          accent={c.bookedCount > 0}
        />
      </div>
    </Link>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
        {label}
      </div>
      <div
        className={`text-base font-semibold monoshine ${
          accent ? "text-brand" : "text-ink-900 dark:text-ink-50"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
