import { dashboardStats, listCampaignsWithStats } from "@/lib/db/queries";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { CampaignCard } from "@/components/campaign-card";
import { EmptyState } from "@/components/empty-state";

export const dynamic = "force-dynamic";

export default function Dashboard() {
  const stats = dashboardStats();
  const campaigns = listCampaignsWithStats();

  return (
    <main className="max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-12">
      <PageHeader
        eyebrow="Workspace"
        title="Dashboard"
        description="Every campaign you've run, every contact Pitchbird found, every email it wrote."
        action={{ href: "/campaigns/new", label: "New campaign" }}
      />

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        <StatCard label="Campaigns" value={stats.totalCampaigns} />
        <StatCard label="Contacts" value={stats.totalContacts} />
        <StatCard
          label="Emails written"
          value={stats.totalEmails}
          hint={`$${stats.totalCostUsd.toFixed(3)} on Claude`}
        />
        <StatCard
          label="Meetings booked"
          value={stats.bookedCount}
          accent={stats.bookedCount > 0}
          hint={`${stats.repliedCount} replied · ${stats.sentCount} sent`}
        />
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-4">
          Campaigns
        </h2>
        {campaigns.length === 0 ? (
          <EmptyState
            title="No campaigns yet"
            description="Describe your ideal customer in plain English. Pitchbird finds them and writes a personalized cold email for each one."
            action={{ href: "/campaigns/new", label: "Start your first campaign" }}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {campaigns.map((c) => (
              <CampaignCard key={c.id} c={c} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
