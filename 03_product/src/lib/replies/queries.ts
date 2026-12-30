import { randomUUID } from "node:crypto";
import { getDb } from "../db/client";
import type { ReplyClassification, ReplyIntent } from "./classifier";

export type StoredReply = {
  id: string;
  emailId: string;
  campaignId: string;
  fromEmail: string;
  receivedAt: string;
  messageId: string | null;
  body: string;
  intent: ReplyIntent;
  confidence: number;
  summary: string;
  suggestedReply: string | null;
  bookingCue: boolean;
  createdAt: string;
};

type ReplyRow = {
  id: string;
  email_id: string;
  campaign_id: string;
  from_email: string;
  received_at: string;
  message_id: string | null;
  body: string;
  intent: string;
  confidence: number;
  summary: string;
  suggested_reply: string | null;
  booking_cue: number;
  created_at: string;
};

function rowToReply(r: ReplyRow): StoredReply {
  return {
    id: r.id,
    emailId: r.email_id,
    campaignId: r.campaign_id,
    fromEmail: r.from_email,
    receivedAt: r.received_at,
    messageId: r.message_id,
    body: r.body,
    intent: r.intent as ReplyIntent,
    confidence: r.confidence,
    summary: r.summary,
    suggestedReply: r.suggested_reply,
    bookingCue: r.booking_cue === 1,
    createdAt: r.created_at,
  };
}

export function insertReply(args: {
  emailId: string;
  campaignId: string;
  fromEmail: string;
  receivedAt: string;
  messageId: string | null;
  body: string;
  classification: ReplyClassification;
}): string | null {
  const db = getDb();
  const id = `rpl_${randomUUID().slice(0, 12)}`;
  try {
    db.prepare(
      `INSERT INTO replies (
        id, email_id, campaign_id, from_email, received_at, message_id,
        body, intent, confidence, summary, suggested_reply, booking_cue
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      id,
      args.emailId,
      args.campaignId,
      args.fromEmail,
      args.receivedAt,
      args.messageId,
      args.body,
      args.classification.intent,
      args.classification.confidence,
      args.classification.summary,
      args.classification.suggestedReply,
      args.classification.bookingCue ? 1 : 0,
    );
    return id;
  } catch (err) {
    // Unique index on message_id — duplicate reply from poller, ignore
    if ((err as Error).message.includes("UNIQUE")) return null;
    throw err;
  }
}

export function listRepliesForCampaign(campaignId: string): StoredReply[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM replies WHERE campaign_id = ? ORDER BY received_at DESC`,
    )
    .all(campaignId) as ReplyRow[];
  return rows.map(rowToReply);
}

export function countRepliesForCampaign(campaignId: string): number {
  const db = getDb();
  const row = db
    .prepare(`SELECT COUNT(*) AS n FROM replies WHERE campaign_id = ?`)
    .get(campaignId) as { n: number };
  return row.n;
}
