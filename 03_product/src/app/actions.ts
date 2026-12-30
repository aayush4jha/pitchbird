"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseIcp } from "@/lib/icp-parser";
import { filterMockContacts } from "@/lib/mock-contacts";
import { writeEmail, writeEmailsForContacts } from "@/lib/email-writer";
import {
  deleteCampaign,
  getContactForEmail,
  getSenderProfile,
  insertCampaign,
  replaceEmail,
  setEmailStatus,
  setSenderProfile,
  updateEmailContent,
} from "@/lib/db/queries";
import type { EmailStatus, SenderProfile } from "@/lib/types";

type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function createCampaign(input: {
  name: string;
  description: string;
  senderOverride?: Partial<SenderProfile>;
  contactLimit?: number;
}): Promise<ActionResult<{ id: string }>> {
  const { name, description, senderOverride = {}, contactLimit = 10 } = input;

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

  const sender: SenderProfile = { ...getSenderProfile(), ...senderOverride };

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

    const id = insertCampaign({
      name: name.trim() || filters.summary.slice(0, 60),
      description,
      filters,
      costUsd: parseCost + writeCost,
      contacts,
      emails: emails.map((e) => ({
        contactId: e.contactId,
        step: 1,
        subject: e.subject,
        body: e.body,
        hookUsed: e.hookUsed,
        status: "draft",
        sentAt: null,
      })),
    });

    revalidatePath("/");
    revalidatePath("/campaigns");
    return { ok: true, data: { id } };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}

export async function deleteCampaignAction(id: string): Promise<void> {
  deleteCampaign(id);
  revalidatePath("/");
  revalidatePath("/campaigns");
  redirect("/");
}

export async function updateEmailAction(
  id: string,
  subject: string,
  body: string,
): Promise<ActionResult> {
  if (!subject.trim() || !body.trim()) {
    return { ok: false, error: "Subject and body cannot be empty." };
  }
  updateEmailContent(id, subject, body);
  revalidatePath("/campaigns");
  return { ok: true, data: undefined };
}

export async function setEmailStatusAction(
  id: string,
  status: EmailStatus,
): Promise<ActionResult> {
  setEmailStatus(id, status);
  revalidatePath("/");
  revalidatePath("/campaigns");
  return { ok: true, data: undefined };
}

export async function regenerateEmailAction(
  emailId: string,
): Promise<ActionResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    return { ok: false, error: "ANTHROPIC_API_KEY is not set." };
  }
  const contact = getContactForEmail(emailId);
  if (!contact) return { ok: false, error: "Email or contact not found." };
  try {
    const sender = getSenderProfile();
    const { email } = await writeEmail(contact, sender);
    replaceEmail(emailId, email.subject, email.body, email.hookUsed);
    revalidatePath("/campaigns");
    return { ok: true, data: undefined };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}

export async function saveSenderAction(
  profile: SenderProfile,
): Promise<ActionResult> {
  setSenderProfile(profile);
  revalidatePath("/settings");
  return { ok: true, data: undefined };
}
