type Props = {
  label: string;
  value: string | number;
  hint?: string;
  accent?: boolean;
};

export function StatCard({ label, value, hint, accent }: Props) {
  return (
    <div
      className={`rounded-lg border p-5 ${
        accent
          ? "border-brand/40 bg-brand/5"
          : "border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900"
      }`}
    >
      <div className="text-xs uppercase tracking-wider text-ink-500 dark:text-ink-400">
        {label}
      </div>
      <div
        className={`mt-2 text-3xl font-semibold monoshine tracking-tight ${
          accent ? "text-brand" : "text-ink-900 dark:text-ink-50"
        }`}
      >
        {value}
      </div>
      {hint && (
        <div className="mt-1 text-xs text-ink-500 dark:text-ink-400">{hint}</div>
      )}
    </div>
  );
}
