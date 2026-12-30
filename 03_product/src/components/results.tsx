import type { CampaignResult } from "@/lib/types";
import { FiltersPanel } from "./filters-panel";
import { ContactRow } from "./contact-row";

export function Results({ result }: { result: CampaignResult }) {
  const emailsByContact = new Map(result.emails.map((e) => [e.contactId, e]));

  return (
    <div className="space-y-6">
      <FiltersPanel filters={result.filters} />

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
            Step 3 · {result.contacts.length} contacts · {result.emails.length} emails written
          </h2>
          <div className="text-xs monoshine text-ink-400 dark:text-ink-600">
            Spent: ${result.costUsd.toFixed(4)}
          </div>
        </div>
        <div className="space-y-4">
          {result.contacts.map((c, i) => (
            <ContactRow
              key={c.id}
              index={i}
              contact={c}
              email={emailsByContact.get(c.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
