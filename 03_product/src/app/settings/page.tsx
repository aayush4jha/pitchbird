import { getSenderProfile } from "@/lib/db/queries";
import { PageHeader } from "@/components/page-header";
import { SettingsForm } from "@/components/settings-form";

export const dynamic = "force-dynamic";

export default function Settings() {
  const sender = getSenderProfile();
  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);

  return (
    <main className="max-w-3xl mx-auto px-6 sm:px-10 py-10 sm:py-12">
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Your sender profile is applied to every new campaign. API keys live in .env.local."
      />

      <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-5 mb-5">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-3">
          API keys
        </h2>
        <div className="flex items-center gap-3">
          <span
            className={`inline-block w-2 h-2 rounded-full ${hasKey ? "bg-emerald-500" : "bg-rose-500"}`}
          />
          <span className="text-sm">
            <code className="text-xs bg-ink-100 dark:bg-ink-950 px-1.5 py-0.5 rounded">
              ANTHROPIC_API_KEY
            </code>{" "}
            {hasKey ? (
              <span className="text-ink-600 dark:text-ink-300">loaded</span>
            ) : (
              <span className="text-rose-600 dark:text-rose-400">
                missing — set it in <code>.env.local</code>
              </span>
            )}
          </span>
        </div>
      </section>

      <SettingsForm initial={sender} />
    </main>
  );
}
