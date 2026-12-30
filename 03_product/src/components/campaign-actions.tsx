"use client";

import { useTransition } from "react";
import { deleteCampaignAction } from "@/app/actions";

export function CampaignActions({ campaignId }: { campaignId: string }) {
  const [isPending, startTransition] = useTransition();

  function onDelete() {
    if (!confirm("Delete this campaign? All contacts and emails will be removed.")) return;
    startTransition(async () => {
      await deleteCampaignAction(campaignId);
    });
  }

  return (
    <button
      onClick={onDelete}
      disabled={isPending}
      className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-3 py-2 text-xs hover:border-brand hover:text-brand transition disabled:opacity-40"
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
