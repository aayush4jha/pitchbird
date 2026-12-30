import type { IcpFilters } from "@/lib/types";

function Chip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-2.5 py-0.5 text-xs text-ink-700 dark:text-ink-300">
      {label}
    </span>
  );
}

export function FiltersPanel({ filters }: { filters: IcpFilters }) {
  return (
    <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6 sm:p-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
          Step 2 · Parsed filters
        </h2>
        <span className="text-xs text-ink-400 dark:text-ink-500">
          Claude Haiku
        </span>
      </div>

      <p className="text-ink-900 dark:text-ink-50 font-medium mb-4">
        {filters.summary}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Row label="Location" items={filters.location} />
        <Row label="Stage" items={filters.stage} />
        <Row
          label="Company size"
          items={[`${filters.companySize.min}–${filters.companySize.max} employees`]}
        />
        <Row label="Industry" items={filters.industry} />
        <Row label="Signals" items={filters.signals} />
        <Row label="Target roles" items={filters.roles} />
      </div>
    </section>
  );
}

function Row({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-ink-400 dark:text-ink-500 mb-1.5">
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.length > 0 ? (
          items.map((it) => <Chip key={it} label={it} />)
        ) : (
          <span className="text-xs text-ink-400 dark:text-ink-600 italic">any</span>
        )}
      </div>
    </div>
  );
}
