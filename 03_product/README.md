# Pitchbird — v0

Single-page Next.js app. Paste an ICP in plain English → get Indian B2B contacts + Claude-written personalized cold emails.

This is the **v0** from Week 2 of the strategic plan. It proves the core magic end-to-end on mock Indian B2B data. Week 3 swaps the mock pool for Apollo + Proxycurl + IndiaMART.

## What's in it

- **Next.js 15** app, App Router, TypeScript
- **Server actions** instead of a separate API — one deployment, no CORS
- **Claude Haiku** parses the ICP → structured filters
- **Claude Sonnet** writes a different cold email per contact (parallel)
- **12 hand-crafted mock Indian B2B contacts** that stand in for Apollo output
- **Zero database** — every run is stateless. Postgres (Supabase) in week 3.

## Setup

```bash
cd 03_product
npm install
cp .env.example .env.local
# edit .env.local, add ANTHROPIC_API_KEY=sk-ant-...
npm run dev
```

Open http://localhost:3000.

## Cost per run

With default limit of 10 contacts:

- 1x Haiku call to parse ICP: ~$0.002
- 10x Sonnet calls to write emails (parallel): ~$0.20

**~$0.20 per campaign.** You'll see the exact cost shown in the UI after each run.

## File map

```
src/
├── app/
│   ├── actions.ts            Server action: parse ICP → source → write
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              Single-page UI
├── components/
│   ├── icp-form.tsx          The textarea + example chips + sender profile
│   ├── filters-panel.tsx     Parsed filters display
│   ├── contact-row.tsx       One contact + their generated email
│   └── results.tsx           Container
└── lib/
    ├── claude.ts             SDK wrapper, model IDs, cost calc
    ├── icp-parser.ts         NL → structured filters (Claude Haiku)
    ├── email-writer.ts       Contact → personalized email (Claude Sonnet)
    ├── mock-contacts.ts      12 hand-crafted Indian B2B contacts
    ├── sender-profile.ts     Default "from" identity
    └── types.ts              Shared TS types
```

## What's deliberately NOT here yet

- Real sourcing — Apollo, Proxycurl, IndiaMART, GST (week 3)
- Sending — Gmail OAuth, Resend, LinkedIn via Unipile, WhatsApp via AiSensy (week 3–4)
- Reply handling + classification (week 3)
- Meeting booking via Cal.com (week 4)
- Auth + multi-user workspaces (week 4+, when first paid customer asks)
- Supabase persistence (week 3)
- Razorpay billing (week 4)

Each one is a named milestone. Don't build ahead of validation.

## Testing it end-to-end

1. Run `npm run dev`.
2. Paste: *"Series A SaaS companies in Bangalore and Mumbai, 50-200 employees, founder is hiring sales people right now"*
3. Click **Find contacts + write emails**.
4. Within ~15 seconds you should see:
   - Parsed filters (location, stage, size, industry, signals)
   - 10 matching contacts from the mock pool
   - A different personalized cold email next to each one, with the hook explained

## For the first design partners

Show this exact v0 in a 10-min screenshare. Paste **their** ICP into the form. Watch their face when they read the first email. That's the sales call — the demo sells itself.
