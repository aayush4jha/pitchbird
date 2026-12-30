import { getSenderProfile } from "@/lib/db/queries";
import { PageHeader } from "@/components/page-header";
import { NewCampaignForm } from "@/components/new-campaign-form";

export const dynamic = "force-dynamic";

export default function NewCampaign() {
  const sender = getSenderProfile();

  return (
    <main className="max-w-4xl mx-auto px-6 sm:px-10 py-10 sm:py-12">
      <PageHeader
        back={{ href: "/", label: "Dashboard" }}
        eyebrow="Create"
        title="New campaign"
        description="Plain English in. Verified Indian B2B contacts and personalized cold emails out. ~15 seconds."
      />

      <NewCampaignForm sender={sender} />
    </main>
  );
}
