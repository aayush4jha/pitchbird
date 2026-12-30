import { WaitlistForm } from "@/components/waitlist-form";

export default function Landing() {
  return (
    <main>
      {/* Top nav */}
      <header className="border-b border-ink-200 dark:border-ink-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <span className="inline-block w-6 h-6 rounded-sm bg-brand" aria-hidden />
            <span className="font-semibold tracking-tight text-ink-900 dark:text-ink-50">
              Pitchbird
            </span>
          </a>
          <div className="flex items-center gap-5 text-xs">
            <a
              href="#how"
              className="text-ink-600 dark:text-ink-300 hover:text-brand hidden sm:inline"
            >
              How it works
            </a>
            <a
              href="#pricing"
              className="text-ink-600 dark:text-ink-300 hover:text-brand hidden sm:inline"
            >
              Pricing
            </a>
            <a
              href="#waitlist"
              className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-3 py-1.5 font-medium hover:bg-brand dark:hover:bg-brand transition"
            >
              Join waitlist
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 sm:pt-28 pb-16 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 text-brand px-3 py-1 text-xs font-medium uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            Opening to 20 founders · Jan 2027
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 leading-[1.08]">
            The AI SDR built for{" "}
            <span className="text-brand">Indian B2B.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-ink-600 dark:text-ink-300 max-w-2xl leading-relaxed">
            Pitchbird finds your buyers across Apollo, LinkedIn, and IndiaMART, writes a different cold email to each one in your voice, and books meetings — over email, LinkedIn, and WhatsApp.
          </p>
          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <a
              href="#waitlist"
              className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-5 py-3 text-sm font-medium hover:bg-brand dark:hover:bg-brand transition"
            >
              Get early access →
            </a>
            <a
              href="https://cal.com/aayush4jha/15min"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 px-5 py-3 text-sm font-medium hover:border-brand hover:text-brand transition"
            >
              Skip the queue · 15 min call
            </a>
          </div>
          <p className="mt-6 text-xs text-ink-500">
            One-eighth the cost of a human SDR. Starting at ₹15,000/month.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="border-y border-ink-200 dark:border-ink-800 bg-ink-100/60 dark:bg-ink-950/60">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <h2 className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">
            The problem
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 max-w-3xl">
            Indian B2B outbound is broken.
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-3 text-sm text-ink-700 dark:text-ink-200">
            <Problem
              stat="₹1,00,000 / mo"
              label="What one SDR in Bangalore costs you — fully loaded. They quit in 9 months."
            />
            <Problem
              stat="15–25"
              label="Cold emails per day per SDR. Most are templates. Most never get opened."
            />
            <Problem
              stat="0% India-native"
              label="US tools don't speak Hinglish, don't touch IndiaMART, don't send WhatsApp."
            />
          </div>
          <p className="mt-10 text-base sm:text-lg text-ink-700 dark:text-ink-200 max-w-3xl">
            Every Indian B2B founder is in some version of this pain. Pitchbird replaces the SDR seat with a software agent that works 24/7, never quits, and compounds its learning across every customer.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-5xl mx-auto px-6 py-20 sm:py-28">
        <h2 className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">
          How it works
        </h2>
        <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 max-w-3xl mb-12">
          One workspace. Three channels. Zero template emails.
        </h3>

        <div className="space-y-12">
          <Step
            n="1"
            title="Describe your buyer."
            body="Plain English. 'Series A SaaS founders in Bangalore hiring sales right now.' That's it. No filters, no boolean queries, no CSV."
          />
          <Step
            n="2"
            title="We find 500 of them, and write to each one personally."
            body="Pitchbird sources from Apollo + LinkedIn + IndiaMART + GST records. Reads each company's website, their founder's last LinkedIn post, their funding news. Writes an email that sounds like you wrote it after 20 minutes of research."
          />
          <Step
            n="3"
            title="Pitchbird reads replies. You see meetings on your calendar."
            body="Classifies intent, drafts your response, books the meeting on Cal.com. You wake up and your day is sales calls, not inbox triage."
          />
        </div>
      </section>

      {/* Compare */}
      <section className="border-y border-ink-200 dark:border-ink-800 bg-ink-100/60 dark:bg-ink-950/60">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">
            Why not just hire an SDR?
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 max-w-3xl mb-8">
            Because the math never worked.
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-200 dark:border-ink-800">
                  <th className="text-left py-3 pr-4 text-xs uppercase tracking-wider text-ink-500 font-semibold">
                    &nbsp;
                  </th>
                  <th className="text-left py-3 px-4 text-xs uppercase tracking-wider text-ink-500 font-semibold">
                    Human SDR
                  </th>
                  <th className="text-left py-3 pl-4 text-xs uppercase tracking-wider text-brand font-semibold">
                    Pitchbird
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200 dark:divide-ink-800">
                <CompareRow a="Monthly cost" b="₹70k – ₹1.5L" c="₹15k – ₹75k" />
                <CompareRow a="Emails / day" b="15 – 25" c="100 – 500" />
                <CompareRow a="Channels" b="Email only" c="Email + LinkedIn + WhatsApp" />
                <CompareRow a="Ramp time" b="3 – 6 months" c="1 day" />
                <CompareRow a="Attrition" b="9 months average" c="Never" />
                <CompareRow
                  a="India-native data"
                  b="Manual Googling"
                  c="Apollo + IndiaMART + GST, auto"
                />
                <CompareRow a="Hinglish copy" b="If you're lucky" c="Built-in" />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-20 sm:py-28">
        <h2 className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">
          Pricing
        </h2>
        <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 max-w-3xl mb-10">
          No setup fee. No minimum term. No contract.
        </h3>

        <div className="grid gap-4 sm:grid-cols-3">
          <PriceCard
            name="Starter"
            price="₹15,000"
            cadence="/ month"
            features={[
              "100 contacts / month",
              "1 mailbox",
              "Email + LinkedIn",
              "Reply draft assistant",
            ]}
          />
          <PriceCard
            name="Growth"
            price="₹35,000"
            cadence="/ month"
            highlight
            features={[
              "500 contacts / month",
              "2 mailboxes",
              "Email + LinkedIn + WhatsApp",
              "Auto reply classification",
              "Meeting booking (Cal.com)",
            ]}
          />
          <PriceCard
            name="Scale"
            price="₹75,000"
            cadence="/ month"
            features={[
              "2,000 contacts / month",
              "5 mailboxes",
              "Custom ICPs",
              "Dedicated Slack channel",
              "Priority roadmap",
            ]}
          />
        </div>
        <p className="mt-6 text-xs text-ink-500">
          20% off annual plans. All plans: no setup fee, no minimum term.
        </p>
      </section>

      {/* Waitlist */}
      <section
        id="waitlist"
        className="border-t border-ink-200 dark:border-ink-800 bg-ink-100/60 dark:bg-ink-950/60"
      >
        <div className="max-w-3xl mx-auto px-6 py-20 sm:py-24">
          <h2 className="text-xs uppercase tracking-wider text-brand font-semibold mb-3">
            Early access
          </h2>
          <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 mb-3">
            Twenty spots.
          </h3>
          <p className="text-base text-ink-700 dark:text-ink-200 mb-8 max-w-2xl">
            Indian B2B founders at Seed to Series B. You ship a real cold outbound campaign in a 30-minute call with me. In return: free during the pilot, brutal weekly feedback, and public case study rights when it works.
          </p>

          <div className="rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-6 sm:p-7">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-start gap-5">
          <span className="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center font-semibold shrink-0">
            AJ
          </span>
          <div>
            <h3 className="font-semibold text-ink-900 dark:text-ink-50">
              Who's building this
            </h3>
            <p className="mt-2 text-sm text-ink-700 dark:text-ink-200 leading-relaxed">
              <span className="font-medium">Aayush Jha</span> — final-year AI student at SVNIT Surat. Ex-Wells Fargo (observability + anomaly detection), Dholakia Ventures (full-stack + AI workflows). Building Pitchbird solo.
            </p>
            <p className="mt-3 text-xs text-ink-500">
              <a
                href="https://www.linkedin.com/in/aayush4jha/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand"
              >
                LinkedIn
              </a>
              <span className="mx-2">·</span>
              <a
                href="https://github.com/aayush4jha/pitchbird"
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand"
              >
                GitHub
              </a>
              <span className="mx-2">·</span>
              <a
                href="mailto:aayush4freelancer@gmail.com"
                className="hover:text-brand"
              >
                aayush4freelancer@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-200 dark:border-ink-800">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-ink-500">
          <span>© 2027 Pitchbird · Built in Surat</span>
          <a href="#waitlist" className="hover:text-brand">
            Get early access →
          </a>
        </div>
      </footer>
    </main>
  );
}

function Problem({ stat, label }: { stat: string; label: string }) {
  return (
    <div className="rounded-lg border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 p-5">
      <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-brand mb-1">
        {stat}
      </div>
      <p className="text-sm text-ink-700 dark:text-ink-200">{label}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="flex gap-6 items-start">
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand text-white font-semibold shrink-0 monoshine">
        {n}
      </span>
      <div className="flex-1 min-w-0">
        <h4 className="text-xl font-semibold text-ink-900 dark:text-ink-50">
          {title}
        </h4>
        <p className="mt-2 text-base text-ink-700 dark:text-ink-200 leading-relaxed max-w-2xl">
          {body}
        </p>
      </div>
    </div>
  );
}

function CompareRow({ a, b, c }: { a: string; b: string; c: string }) {
  return (
    <tr>
      <td className="py-3 pr-4 text-ink-600 dark:text-ink-300 text-sm">{a}</td>
      <td className="py-3 px-4 text-ink-500 dark:text-ink-400 text-sm">{b}</td>
      <td className="py-3 pl-4 text-ink-900 dark:text-ink-50 font-medium text-sm">
        {c}
      </td>
    </tr>
  );
}

function PriceCard({
  name,
  price,
  cadence,
  features,
  highlight,
}: {
  name: string;
  price: string;
  cadence: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-6 ${
        highlight
          ? "border-brand bg-brand/5"
          : "border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900"
      }`}
    >
      <div className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
        {name}
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 monoshine">
          {price}
        </span>
        <span className="text-sm text-ink-500">{cadence}</span>
      </div>
      <ul className="mt-5 space-y-2 text-sm text-ink-700 dark:text-ink-200">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="text-brand shrink-0 mt-0.5">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
