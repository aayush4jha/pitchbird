# Pitchbird — landing page

Public marketing site at `pitchbird.in`. Separate Next.js app so it deploys to Vercel independently from the SQLite-bound product.

Runs on **`http://localhost:4322`** locally.

## Deploy to Vercel (5 minutes)

```bash
cd 06_landing
npm install
npm run build      # verify it compiles

# One-time:
npx vercel link      # creates .vercel/ and attaches a Vercel project
npx vercel --prod    # deploys
```

Point `pitchbird.in` DNS at Vercel in the Vercel dashboard → Project → Domains.

## Environment variables (optional)

Set these in Vercel → Project → Settings → Environment Variables:

```
RESEND_API_KEY   = re_xxx
NOTIFY_EMAIL     = aayush4freelancer@gmail.com
FROM_EMAIL       = waitlist@pitchbird.in
```

If `RESEND_API_KEY` is unset, waitlist signups are just logged to the Vercel function logs. The signup still succeeds — the user sees "You're in."

## What's on the page

- Hero · The AI SDR built for Indian B2B
- Problem · Why Indian outbound is broken (3 stat blocks)
- How it works · 3 steps
- Compare table · Human SDR vs Pitchbird
- Pricing · 3 tiers (Starter / Growth / Scale)
- Waitlist form · 5 fields
- Founder bio + links

## Local dev

```bash
cp .env.example .env.local   # optional — only needed for Resend notifications
npm run dev                   # http://localhost:4322
```
