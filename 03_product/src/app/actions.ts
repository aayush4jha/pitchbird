"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseIcp } from "@/lib/icp-parser";
import { sourceContacts } from "@/lib/sourcing";
import { writeEmail, writeEmailsForContacts } from "@/lib/email-writer";
import {
  deleteCampaign,
  getContactForEmail,
  getEmailWithContact,
  getSenderProfile,
  insertCampaign,
  replaceEmail,
  setEmailStatus,
  setSenderProfile,
  updateEmailContent,
} from "@/lib/db/queries";
import { getSender } from "@/lib/send";
import { pollInboxOnce } from "@/lib/replies/imap-poller";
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
    const sourced = await sourceContacts({ filters, limit: contactLimit });
    const { emails, costUsd: writeCost } = await writeEmailsForContacts(
      sourced.contacts,
      sender,
    );

    const id = insertCampaign({
      name: name.trim() || filters.summary.slice(0, 60),
      description,
      filters,
      costUsd: parseCost + writeCost + (sourced.costUsd ?? 0),
      contacts: sourced.contacts,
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

export async function sendEmailAction(
  emailId: string,
): Promise<ActionResult<{ messageId: string; mode: "smtp" | "log" }>> {
  const packed = getEmailWithContact(emailId);
  if (!packed) return { ok: false, error: "Email not found." };
  const { email, contact } = packed;
  const sender = getSenderProfile();
  const backend = getSender();

  const result = await backend.send({
    to: contact.email,
    toName: `${contact.firstName} ${contact.lastName}`,
    from: sender.email,
    fromName: sender.name,
    subject: email.subject,
    body: email.body,
    replyTo: sender.email,
  });

  if (!result.ok) return { ok: false, error: result.error };

  setEmailStatus(emailId, "sent");
  revalidatePath("/");
  revalidatePath(`/campaigns/${email.campaignId}`);
  return {
    ok: true,
    data: { messageId: result.messageId, mode: backend.kind },
  };
}

export async function senderBackendStatus(): Promise<{
  kind: "smtp" | "log";
  configured: boolean;
}> {
  const s = getSender();
  return { kind: s.kind, configured: s.kind !== "log" };
}

export async function pollInboxAction(): Promise<
  ActionResult<{ checked: number; matched: number; classified: number; costUsd: number }>
> {
  if (!process.env.IMAP_HOST || !process.env.IMAP_USER || !process.env.IMAP_PASS) {
    return {
      ok: false,
      error: "IMAP not configured. Set IMAP_HOST / IMAP_USER / IMAP_PASS in .env.local.",
    };
  }
  try {
    const stats = await pollInboxOnce({ lookback: 50 });
    revalidatePath("/");
    revalidatePath("/campaigns");
    return { ok: true, data: stats };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}
