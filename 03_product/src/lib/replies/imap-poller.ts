import { ImapFlow } from "imapflow";
import { simpleParser } from "mailparser";
import { getDb } from "../db/client";
import { classifyReply } from "./classifier";
import { insertReply } from "./queries";
import type { EmailStatus } from "../types";

type SentEmailRow = {
  id: string;
  campaign_id: string;
  subject: string;
  body: string;
  contact_email: string;
};

/**
 * Pull the last N messages from the IMAP inbox, match them to sent Pitchbird
 * emails by sender address, classify via Claude, persist.
 *
 * Also auto-advances the matched email's status to "replied" (or "booked" if
 * the classifier detected a booking cue).
 */
export async function pollInboxOnce(opts?: { lookback?: number }): Promise<{
  checked: number;
  matched: number;
  classified: number;
  costUsd: number;
}> {
  const host = process.env.IMAP_HOST;
  const user = process.env.IMAP_USER;
  const pass = process.env.IMAP_PASS;
  if (!host || !user || !pass) {
    throw new Error("IMAP_HOST / IMAP_USER / IMAP_PASS must be set to poll inbox.");
  }

  const port = Number(process.env.IMAP_PORT ?? 993);
  const lookback = opts?.lookback ?? 30;

  const db = getDb();
  const sentIndex = new Map<string, SentEmailRow>();
  const rows = db
    .prepare(
      `SELECT e.id, e.campaign_id, e.subject, e.body, c.email AS contact_email
       FROM emails e
       INNER JOIN contacts c ON c.id = e.contact_id
       WHERE e.status IN ('sent','replied','booked')`,
    )
    .all() as SentEmailRow[];
  for (const r of rows) {
    sentIndex.set(r.contact_email.toLowerCase(), r);
  }

  const client = new ImapFlow({
    host,
    port,
    secure: true,
    auth: { user, pass },
    logger: false,
  });

  await client.connect();
  let checked = 0;
  let matched = 0;
  let classified = 0;
  let costUsd = 0;

  try {
    await client.mailboxOpen("INBOX");
    const status = await client.status("INBOX", { messages: true });
    const total = status.messages ?? 0;
    if (total === 0) return { checked, matched, classified, costUsd };

    const from = Math.max(1, total - lookback + 1);
    const range = `${from}:*`;
    for await (const msg of client.fetch(range, { envelope: true, source: true, uid: true })) {
      checked++;
      const fromAddr = msg.envelope?.from?.[0]?.address?.toLowerCase();
      if (!fromAddr) continue;
      const match = sentIndex.get(fromAddr);
      if (!match) continue;
      matched++;

      let bodyText = "";
      let messageId: string | null = msg.envelope?.messageId ?? null;
      try {
        const parsed = await simpleParser(msg.source as Buffer);
        bodyText = (parsed.text ?? parsed.html ?? "").toString();
        messageId = parsed.messageId ?? messageId;
      } catch {
        bodyText = (msg.source as Buffer).toString("utf8").slice(0, 10_000);
      }

      try {
        const { classification, costUsd: c } = await classifyReply({
          originalSubject: match.subject,
          originalBody: match.body,
          replyText: bodyText.slice(0, 8_000),
        });
        costUsd += c;

        const replyId = insertReply({
          emailId: match.id,
          campaignId: match.campaign_id,
          fromEmail: fromAddr,
          receivedAt: (msg.envelope?.date ?? new Date()).toISOString(),
          messageId,
          body: bodyText,
          classification,
        });
        if (replyId) {
          classified++;
          const nextStatus: EmailStatus = classification.bookingCue
            ? "booked"
            : classification.intent === "unsubscribe"
              ? "unsubscribed"
              : "replied";
          db.prepare(
            `UPDATE emails SET status = ?, updated_at = datetime('now') WHERE id = ?`,
          ).run(nextStatus, match.id);
        }
      } catch (err) {
        console.error("[pitchbird] classify failed:", (err as Error).message);
      }
    }
  } finally {
    await client.logout();
  }

  return { checked, matched, classified, costUsd };
}
