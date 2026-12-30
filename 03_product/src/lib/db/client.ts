import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "pitchbird.db");

type GlobalWithDb = typeof globalThis & { __pitchbirdDb?: Database.Database };
const g = globalThis as GlobalWithDb;

function createDb(): Database.Database {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  return db;
}

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS campaigns (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      description TEXT NOT NULL,
      filters     TEXT NOT NULL,
      cost_usd    REAL NOT NULL DEFAULT 0,
      created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id                      TEXT PRIMARY KEY,
      campaign_id             TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
      first_name              TEXT NOT NULL,
      last_name               TEXT NOT NULL,
      title                   TEXT NOT NULL,
      email                   TEXT NOT NULL,
      linkedin_url            TEXT NOT NULL,
      company_name            TEXT NOT NULL,
      company_domain          TEXT NOT NULL,
      company_city            TEXT NOT NULL,
      company_stage           TEXT NOT NULL,
      company_employee_count  INTEGER NOT NULL,
      company_industry        TEXT NOT NULL,
      company_description     TEXT NOT NULL,
      company_recent_signal   TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_contacts_campaign ON contacts(campaign_id);

    CREATE TABLE IF NOT EXISTS emails (
      id          TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
      contact_id  TEXT NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
      step        INTEGER NOT NULL DEFAULT 1,
      subject     TEXT NOT NULL,
      body        TEXT NOT NULL,
      hook_used   TEXT NOT NULL,
      status      TEXT NOT NULL DEFAULT 'draft',
      sent_at     TEXT,
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_emails_campaign ON emails(campaign_id);
    CREATE INDEX IF NOT EXISTS idx_emails_contact ON emails(contact_id);
    CREATE INDEX IF NOT EXISTS idx_emails_status ON emails(status);

    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS replies (
      id                  TEXT PRIMARY KEY,
      email_id            TEXT NOT NULL REFERENCES emails(id) ON DELETE CASCADE,
      campaign_id         TEXT NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
      from_email          TEXT NOT NULL,
      received_at         TEXT NOT NULL,
      message_id          TEXT,
      body                TEXT NOT NULL,
      intent              TEXT NOT NULL,
      confidence          REAL NOT NULL,
      summary             TEXT NOT NULL,
      suggested_reply     TEXT,
      booking_cue         INTEGER NOT NULL DEFAULT 0,
      created_at          TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_replies_email ON replies(email_id);
    CREATE INDEX IF NOT EXISTS idx_replies_campaign ON replies(campaign_id);
    CREATE UNIQUE INDEX IF NOT EXISTS uq_replies_message ON replies(message_id) WHERE message_id IS NOT NULL;
  `);
}

export function getDb(): Database.Database {
  if (!g.__pitchbirdDb) {
    g.__pitchbirdDb = createDb();
  }
  return g.__pitchbirdDb;
}
