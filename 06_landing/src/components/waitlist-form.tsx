"use client";

import { useState, useTransition } from "react";
import { submitWaitlist } from "@/app/actions";

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [companyLinkedin, setCompanyLinkedin] = useState("");
  const [currentOutbound, setCurrentOutbound] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit() {
    setError(null);
    startTransition(async () => {
      const r = await submitWaitlist({
        name,
        email,
        company,
        companyLinkedin,
        currentOutbound,
      });
      if (r.ok) setSubmitted(true);
      else setError(r.error);
    });
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 p-6 slide-up">
        <h3 className="text-base font-semibold text-emerald-700 dark:text-emerald-300">
          You're in.
        </h3>
        <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-300">
          I'll email you within 48 hours. If you want to skip the queue, grab a 15-min slot:{" "}
          <a
            href="https://cal.com/aayush4jha/15min"
            target="_blank"
            rel="noreferrer"
            className="underline font-medium"
          >
            cal.com/aayush4jha/15min
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-3"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Your name"
          value={name}
          onChange={setName}
          placeholder="Riya Menon"
          required
        />
        <Input
          label="Work email"
          value={email}
          onChange={setEmail}
          type="email"
          placeholder="riya@company.in"
          required
        />
        <Input
          label="Company"
          value={company}
          onChange={setCompany}
          placeholder="Fluxship"
          required
        />
        <Input
          label="Company LinkedIn URL"
          value={companyLinkedin}
          onChange={setCompanyLinkedin}
          placeholder="linkedin.com/company/fluxship"
        />
      </div>
      <label className="block">
        <span className="text-xs uppercase tracking-wider text-ink-500">
          Current outbound setup <span className="normal-case text-ink-400">(optional)</span>
        </span>
        <textarea
          value={currentOutbound}
          onChange={(e) => setCurrentOutbound(e.target.value)}
          placeholder="E.g. 2 SDRs in Bangalore, we use Apollo + Lemlist, booking 4-6 meetings a month"
          className="mt-1 w-full min-h-[80px] rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
        />
      </label>
      {error && <p className="text-sm text-brand">{error}</p>}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-ink-500">
          20 early-access spots. Indian B2B founders only.
        </p>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-ink-900 dark:bg-ink-50 text-ink-50 dark:text-ink-900 px-5 py-2.5 text-sm font-medium hover:bg-brand dark:hover:bg-brand disabled:opacity-40 transition"
        >
          {isPending ? "Sending…" : "Join the waitlist"}
        </button>
      </div>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-ink-500">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1 w-full rounded-md border border-ink-200 dark:border-ink-800 bg-ink-50 dark:bg-ink-950 px-3 py-2 text-sm"
      />
    </label>
  );
}
