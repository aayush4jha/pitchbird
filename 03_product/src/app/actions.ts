"use server";

import { parseIcp } from "@/lib/icp-parser";
import { filterMockContacts } from "@/lib/mock-contacts";
import { writeEmailsForContacts } from "@/lib/email-writer";
import { defaultSender } from "@/lib/sender-profile";
import type { CampaignResult, SenderProfile } from "@/lib/types";

export async function runCampaign(
  description: string,
  senderOverride?: Partial<SenderProfile>,
  contactLimit = 10,
): Promise<{ ok: true; result: CampaignResult } | { ok: false; error: string }> {
  if (!description.trim()) {
    return { ok: false, error: "Describe your ideal customer before running." };
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return {
      ok: false,
      error:
        "ANTHROPIC_API_KEY is not set. Copy .env.example to .env.local and add your Claude API key.",
    };
  }

  const sender: SenderProfile = { ...defaultSender, ...senderOverride };

  try {
    const { filters, costUsd: parseCost } = await parseIcp(description);

    const contacts = filterMockContacts(
      {
        location: filters.location,
        stage: filters.stage,
        industry: filters.industry,
        companySize: filters.companySize,
      },
      contactLimit,
    );

    const { emails, costUsd: writeCost } = await writeEmailsForContacts(
      contacts,
      sender,
    );

    return {
      ok: true,
      result: {
        filters,
        contacts,
        emails,
        costUsd: parseCost + writeCost,
      },
    };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}
