import { randomUUID } from "node:crypto";
import { getDb } from "./client";
import type {
  Campaign,
  CampaignDetail,
  CampaignWithStats,
  Contact,
  DashboardStats,
  EmailStatus,
  GeneratedEmail,
  IcpFilters,
  SenderProfile,
} from "../types";
import { defaultSender } from "../sender-profile";

type CampaignRow = {
  id: string;
  name: string;
  description: string;
  filters: string;
  cost_usd: number;
  created_at: string;
};

type ContactRow = {
  id: string;
  campaign_id: string;
  first_name: string;
  last_name: string;
  title: string;
  email: string;
  linkedin_url: string;
  company_name: string;
  company_domain: string;
  company_city: string;
  company_stage: string;
  company_employee_count: number;
  company_industry: string;
  company_description: string;
  company_recent_signal: string;
};

type EmailRow = {
  id: string;
  campaign_id: string;
  contact_id: string;
  step: number;
  subject: string;
  body: string;
  hook_used: string;
  status: EmailStatus;
  sent_at: string | null;
  updated_at: string;
};

function rowToCampaign(r: CampaignRow): Campaign {
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    filters: JSON.parse(r.filters) as IcpFilters,
    costUsd: r.cost_usd,
    createdAt: r.created_at,
  };
}

function rowToContact(r: ContactRow): Contact {
  return {
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    title: r.title,
    email: r.email,
    linkedinUrl: r.linkedin_url,
    company: {
      name: r.company_name,
      domain: r.company_domain,
      city: r.company_city,
      stage: r.company_stage,
      employeeCount: r.company_employee_count,
      industry: r.company_industry,
      description: r.company_description,
      recentSignal: r.company_recent_signal,
    },
  };
}

function rowToEmail(r: EmailRow): GeneratedEmail {
  return {
    id: r.id,
    campaignId: r.campaign_id,
    contactId: r.contact_id,
    step: r.step,
    subject: r.subject,
    body: r.body,
    hookUsed: r.hook_used,
    status: r.status,
    sentAt: r.sent_at,
    updatedAt: r.updated_at,
  };
}

// ----- Campaigns -----

export function insertCampaign(args: {
  name: string;
  description: string;
  filters: IcpFilters;
  costUsd: number;
  contacts: Contact[];
  emails: Omit<GeneratedEmail, "id" | "campaignId" | "updatedAt">[];
}): string {
  const db = getDb();
  const id = `cmp_${randomUUID().slice(0, 12)}`;
  const txn = db.transaction(() => {
    db.prepare(
      `INSERT INTO campaigns (id, name, description, filters, cost_usd)
       VALUES (?, ?, ?, ?, ?)`,
    ).run(id, args.name, args.description, JSON.stringify(args.filters), args.costUsd);

    const insertContact = db.prepare(
      `INSERT INTO contacts (
        id, campaign_id, first_name, last_name, title, email, linkedin_url,
        company_name, company_domain, company_city, company_stage,
        company_employee_count, company_industry, company_description,
        company_recent_signal
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    );

    const insertEmail = db.prepare(
      `INSERT INTO emails (
        id, campaign_id, contact_id, step, subject, body, hook_used, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    );

    const originalToNew = new Map<string, string>();
    for (const c of args.contacts) {
      const newId = `ct_${randomUUID().slice(0, 12)}`;
      originalToNew.set(c.id, newId);
      insertContact.run(
        newId,
        id,
        c.firstName,
        c.lastName,
        c.title,
        c.email,
        c.linkedinUrl,
        c.company.name,
        c.company.domain,
        c.company.city,
        c.company.stage,
        c.company.employeeCount,
        c.company.industry,
        c.company.description,
        c.company.recentSignal,
      );
    }

    for (const e of args.emails) {
      const dbContactId = originalToNew.get(e.contactId);
      if (!dbContactId) continue;
      insertEmail.run(
        `em_${randomUUID().slice(0, 12)}`,
        id,
        dbContactId,
        e.step,
        e.subject,
        e.body,
        e.hookUsed,
        e.status,
      );
    }
  });
  txn();
  return id;
}

export function listCampaignsWithStats(): CampaignWithStats[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT
        c.id, c.name, c.description, c.filters, c.cost_usd, c.created_at,
        (SELECT COUNT(*) FROM contacts WHERE campaign_id = c.id) AS contact_count,
        (SELECT COUNT(*) FROM emails WHERE campaign_id = c.id) AS email_count,
        (SELECT COUNT(*) FROM emails WHERE campaign_id = c.id AND status IN ('sent','replied','booked')) AS sent_count,
        (SELECT COUNT(*) FROM emails WHERE campaign_id = c.id AND status IN ('replied','booked')) AS replied_count,
        (SELECT COUNT(*) FROM emails WHERE campaign_id = c.id AND status = 'booked') AS booked_count
      FROM campaigns c
      ORDER BY c.created_at DESC`,
    )
    .all() as (CampaignRow & {
      contact_count: number;
      email_count: number;
      sent_count: number;
      replied_count: number;
      booked_count: number;
    })[];
  return rows.map((r) => ({
    ...rowToCampaign(r),
    contactCount: r.contact_count,
    emailCount: r.email_count,
    sentCount: r.sent_count,
    repliedCount: r.replied_count,
    bookedCount: r.booked_count,
  }));
}

export function getCampaignDetail(id: string): CampaignDetail | null {
  const db = getDb();
  const campaignRow = db
    .prepare(`SELECT * FROM campaigns WHERE id = ?`)
    .get(id) as CampaignRow | undefined;
  if (!campaignRow) return null;

  const contactRows = db
    .prepare(`SELECT * FROM contacts WHERE campaign_id = ? ORDER BY company_name`)
    .all(id) as ContactRow[];

  const emailRows = db
    .prepare(`SELECT * FROM emails WHERE campaign_id = ? ORDER BY step, updated_at`)
    .all(id) as EmailRow[];

  return {
    campaign: rowToCampaign(campaignRow),
    contacts: contactRows.map(rowToContact),
    emails: emailRows.map(rowToEmail),
  };
}

export function deleteCampaign(id: string): void {
  const db = getDb();
  db.prepare(`DELETE FROM campaigns WHERE id = ?`).run(id);
}

// ----- Emails -----

export function updateEmailContent(
  id: string,
  subject: string,
  body: string,
): void {
  const db = getDb();
  db.prepare(
    `UPDATE emails SET subject = ?, body = ?, updated_at = datetime('now') WHERE id = ?`,
  ).run(subject, body, id);
}

export function setEmailStatus(id: string, status: EmailStatus): void {
  const db = getDb();
  const sentAt =
    status === "sent" || status === "replied" || status === "booked"
      ? "datetime('now')"
      : "sent_at";
  db.prepare(
    `UPDATE emails
     SET status = ?, sent_at = ${sentAt}, updated_at = datetime('now')
     WHERE id = ?`,
  ).run(status, id);
}

export function getContactForEmail(emailId: string): Contact | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT c.* FROM contacts c
       INNER JOIN emails e ON e.contact_id = c.id
       WHERE e.id = ?`,
    )
    .get(emailId) as ContactRow | undefined;
  return row ? rowToContact(row) : null;
}

export function replaceEmail(
  id: string,
  subject: string,
  body: string,
  hookUsed: string,
): void {
  const db = getDb();
  db.prepare(
    `UPDATE emails
     SET subject = ?, body = ?, hook_used = ?, status = 'draft', updated_at = datetime('now')
     WHERE id = ?`,
  ).run(subject, body, hookUsed, id);
}

// ----- Dashboard -----

export function dashboardStats(): DashboardStats {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT
        (SELECT COUNT(*) FROM campaigns) AS total_campaigns,
        (SELECT COUNT(*) FROM contacts) AS total_contacts,
        (SELECT COUNT(*) FROM emails) AS total_emails,
        (SELECT IFNULL(SUM(cost_usd), 0) FROM campaigns) AS total_cost,
        (SELECT COUNT(*) FROM emails WHERE status IN ('sent','replied','booked')) AS sent_count,
        (SELECT COUNT(*) FROM emails WHERE status IN ('replied','booked')) AS replied_count,
        (SELECT COUNT(*) FROM emails WHERE status = 'booked') AS booked_count`,
    )
    .get() as {
      total_campaigns: number;
      total_contacts: number;
      total_emails: number;
      total_cost: number;
      sent_count: number;
      replied_count: number;
      booked_count: number;
    };
  return {
    totalCampaigns: row.total_campaigns,
    totalContacts: row.total_contacts,
    totalEmails: row.total_emails,
    totalCostUsd: row.total_cost,
    sentCount: row.sent_count,
    repliedCount: row.replied_count,
    bookedCount: row.booked_count,
  };
}

// ----- Settings -----

const SENDER_KEY = "sender_profile";

export function getSenderProfile(): SenderProfile {
  const db = getDb();
  const row = db
    .prepare(`SELECT value FROM settings WHERE key = ?`)
    .get(SENDER_KEY) as { value: string } | undefined;
  if (!row) return defaultSender;
  try {
    return { ...defaultSender, ...(JSON.parse(row.value) as Partial<SenderProfile>) };
  } catch {
    return defaultSender;
  }
}

export function setSenderProfile(profile: SenderProfile): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
  ).run(SENDER_KEY, JSON.stringify(profile));
}
