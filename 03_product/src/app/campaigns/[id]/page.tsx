import { notFound } from "next/navigation";
import { getCampaignDetail } from "@/lib/db/queries";
import { listRepliesForCampaign } from "@/lib/replies/queries";
import { PageHeader } from "@/components/page-header";
import { FiltersPanel } from "@/components/filters-panel";
import { ContactEmailRow } from "@/components/contact-email-row";
import { CampaignActions } from "@/components/campaign-actions";
import { ExportCsvButton } from "@/components/export-csv-button";
import { RepliesPanel } from "@/components/replies-panel";

export const dynamic = "force-dynamic";

export default async function CampaignDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const detail = getCampaignDetail(id);
  if (!detail) notFound();

  const { campaign, contacts, emails } = detail;
  const replies = listRepliesForCampaign(id);
  const emailsByContact = new Map(emails.map((e) => [e.contactId, e]));

  const stats = {
    sent: emails.filter((e) =>
      ["sent", "replied", "booked"].includes(e.status),
    ).length,
    replied: emails.filter((e) => ["replied", "booked"].includes(e.status))
      .length,
    booked: emails.filter((e) => e.status === "booked").length,
  };

  return (
    <main className="max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-12">
      <PageHeader
        back={{ href: "/", label: "Dashboard" }}
        eyebrow="Campaign"
        title={campaign.name}
        description={campaign.description}
        secondary={
          <>
            <ExportCsvButton
              campaignName={campaign.name}
              contacts={contacts}
              emails={emails}
            />
            <CampaignActions campaignId={campaign.id} />
          </>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
        <MiniStat label="Contacts" value={contacts.length} />
        <MiniStat label="Emails" value={emails.length} />
        <MiniStat label="Sent" value={stats.sent} />
        <MiniStat label="Replied" value={stats.replied} />
        <MiniStat label="Booked" value={stats.booked} accent={stats.booked > 0} />
      </div>

      <div className="space-y-6">
        <FiltersPanel filters={campaign.filters} />

        <RepliesPanel replies={replies} />

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              Contacts · Emails
            </h2>
            <span className="text-xs text-ink-400 dark:text-ink-600 monoshine">
              Cost: ${campaign.costUsd.toFixed(4)}
            </span>
          </div>

          <div className="space-y-3">
            {contacts.map((c, i) => {
              const email = emailsByContact.get(c.id);
              if (!email) return null;
              return (
                <ContactEmailRow
                  key={c.id}
                  index={i}
                  contact={c}
                  email={email}
                />
              );
            })}
          </div>
        </section>

        <section className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-3">
            What's next
          </h2>
          <ul className="space-y-2 text-sm text-ink-700 dark:text-ink-200">
            <li>
              <span className="font-medium">1.</span> Review each email. Edit the
              subject or body inline if needed. Click <em>Approve</em> when
              ready.
            </li>
            <li>
              <span className="font-medium">2.</span> Approved emails can be
              marked <em>Sent</em> manually (v0) — in v1 Pitchbird sends via your
              Gmail OAuth.
            </li>
            <li>
              <span className="font-medium">3.</span> When someone replies, mark{" "}
              <em>Replied</em>. When a meeting is booked, mark <em>Booked</em>.
              Dashboard updates immediately.
            </li>
            <li className="text-ink-500 dark:text-ink-400 pt-2">
              v1 (week 3): Gmail / Resend send · LinkedIn via Unipile · reply
              classification · meeting booking.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}

function MiniStat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-4">
      <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
        {label}
      </div>
      <div
        className={`mt-1 text-2xl font-semibold monoshine ${
          accent ? "text-brand" : "text-ink-900 dark:text-ink-50"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
