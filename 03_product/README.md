# Pitchbird — v0.2 (complete platform)

Full Next.js platform for Indian B2B outbound. Multi-page, persistent, with campaign management, inline email editing, and status tracking.

Runs on **`http://localhost:4321`**.

## What's in it

| Feature | Status |
|---|---|
| ICP in plain English → structured filters (Claude Haiku) | ✅ |
| Source contacts (12-contact mock Indian B2B pool) | ✅ |
| Personalized cold email per contact (Claude Sonnet, parallel) | ✅ |
| **SQLite persistence** — campaigns survive restarts | ✅ |
| **Multi-campaign dashboard** with per-campaign stats | ✅ |
| **Campaign detail page** — contacts + emails, expandable | ✅ |
| **Inline email editor** — tweak subject/body, save | ✅ |
| **Status tracking** — draft → approved → sent → replied → booked | ✅ |
| **Regenerate email** — one-click re-write via Claude | ✅ |
| **CSV export** per campaign | ✅ |
| **Settings page** — persistent sender profile | ✅ |
| **Sidebar navigation** — Dashboard / New campaign / Settings | ✅ |
| Gmail OAuth + real sending | ⏳ week 3 |
| LinkedIn via Unipile | ⏳ week 3 |
| WhatsApp via AiSensy | ⏳ week 4 |
| Reply classification + meeting booking (Cal.com) | ⏳ week 3–4 |
| Multi-user auth + billing (Razorpay) | ⏳ week 4+ |
| Real sourcing (Apollo + Proxycurl + IndiaMART + GST) | ⏳ week 3 |

## Setup

```bash
cd 03_product
npm install
cp .env.example .env.local
# edit .env.local, add ANTHROPIC_API_KEY=sk-ant-...
npm run dev
```

Open **http://localhost:4321**.

The SQLite database at `data/pitchbird.db` is created automatically on first run.

## Tech stack

- **Next.js 15** (App Router)
- **TypeScript** strict
- **Tailwind CSS 3.4**
- **better-sqlite3** — synchronous local SQLite
- **@anthropic-ai/sdk** — Claude Haiku (ICP parsing) + Claude Sonnet (email writing)
- **Server actions** — no separate API server

## File map

```
src/
├── app/
│   ├── actions.ts                  All server actions (create, edit, status, delete, regenerate, save settings)
│   ├── globals.css
│   ├── layout.tsx                  Sidebar + main layout
│   ├── page.tsx                    Dashboard — stats + campaign list
│   ├── campaigns/
│   │   ├── new/page.tsx            New campaign form
│   │   └── [id]/page.tsx           Campaign detail
│   └── settings/page.tsx           Sender profile + API key status
├── components/
│   ├── sidebar.tsx                 Left nav
│   ├── page-header.tsx             Eyebrow + title + action
│   ├── stat-card.tsx
│   ├── empty-state.tsx
│   ├── status-badge.tsx            Color-coded email status
│   ├── campaign-card.tsx           Dashboard list item
│   ├── campaign-actions.tsx        Delete campaign
│   ├── export-csv-button.tsx       CSV download
│   ├── new-campaign-form.tsx       ICP input + example chips
│   ├── filters-panel.tsx           Parsed-filters display
│   ├── contact-email-row.tsx       The workhorse — expandable, editable, status transitions, regenerate
│   └── settings-form.tsx           Sender profile
└── lib/
    ├── claude.ts                   SDK + cost calc
    ├── icp-parser.ts               NL → structured filters
    ├── email-writer.ts             Contact → email (parallel)
    ├── mock-contacts.ts            12 hand-crafted Indian B2B contacts
    ├── sender-profile.ts           Default sender identity
    ├── types.ts
    └── db/
        ├── client.ts               SQLite connection + migration
        └── queries.ts              Typed CRUD
```

## Data model

- **campaigns** · id, name, description (ICP text), filters JSON, cost, created_at
- **contacts** · snapshot per campaign (no shared contact registry yet — simpler semantics)
- **emails** · one per contact per step (step 1 only in v0), with status + sent_at + updated_at
- **settings** · key/value for sender profile

SQLite file lives at `./data/pitchbird.db`. Gitignored. Delete it to reset.

## Email status state machine

```
         ┌─────────────┐
         │    draft    │ ← start here (and after any regenerate)
         └──────┬──────┘
                │ Approve
                ▼
         ┌─────────────┐
         │  approved   │
         └──────┬──────┘
                │ Mark sent
                ▼
         ┌─────────────┐
         │    sent     │
         └──────┬──────┘
                │ Mark replied
                ▼
         ┌─────────────┐
         │   replied   │
         └──────┬──────┘
                │ Mark booked
                ▼
         ┌─────────────┐
         │   booked    │ ← drives "meetings booked" stat on dashboard
         └─────────────┘
```

Any status can be reset to `draft` via the "Reset to draft" button.
`bounced` and `unsubscribed` exist in the type but aren't exposed in UI yet.

## Cost per run

- 1x Claude Haiku call (parse ICP): ~$0.002
- 10x Claude Sonnet calls in parallel (write emails): ~$0.18

**Roughly $0.20 per 10-contact campaign.** Exact cost shown per campaign on the detail page.

## For the first design-partner demo

1. Open `http://localhost:4321`.
2. Click **New campaign**.
3. Ask the design partner for their ICP in plain English. Paste it.
4. Click **Find contacts + write emails**. Wait ~15 seconds.
5. Walk them through 2-3 emails. Edit one inline in front of them.
6. Click **Approve**, then **Mark sent**. Show dashboard update.
7. That's the sales call.

## What to build next (week 3)

1. Replace `mock-contacts.ts` with real Apollo + Proxycurl adapters (adapter interface already clean)
2. Gmail OAuth + Resend for real email sending — triggered on `approved → sent` transition
3. Inbox polling (Gmail API) for reply detection + auto-classification (Claude)
4. Follow-up sequences (step 2 and 3)
5. Cal.com integration for booking links
6. Supabase migration (ditch SQLite once multi-user is needed)
