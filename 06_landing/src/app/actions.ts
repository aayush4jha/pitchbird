"use server";

import { Resend } from "resend";

type Submission = {
  name: string;
  email: string;
  company: string;
  companyLinkedin: string;
  currentOutbound: string;
};

export type SignupResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitWaitlist(form: Submission): Promise<SignupResult> {
  if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
    return { ok: false, error: "Name, email, and company are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    return { ok: false, error: "That doesn't look like a valid email." };
  }

  const line = [
    `New Pitchbird waitlist signup`,
    `────────────────`,
    `Name:         ${form.name}`,
    `Email:        ${form.email}`,
    `Company:      ${form.company}`,
    `LinkedIn:     ${form.companyLinkedin || "—"}`,
    `Outbound:     ${form.currentOutbound || "—"}`,
    `Received:     ${new Date().toISOString()}`,
  ].join("\n");

  console.log(line);

  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: true };

  const to = process.env.NOTIFY_EMAIL;
  const from = process.env.FROM_EMAIL;
  if (!to || !from) return { ok: true };

  try {
    const resend = new Resend(key);
    await resend.emails.send({
      from,
      to,
      replyTo: form.email,
      subject: `Pitchbird waitlist · ${form.company} (${form.name})`,
      text: line,
    });
  } catch (err) {
    console.error("[pitchbird-landing] resend failed:", (err as Error).message);
  }

  return { ok: true };
}
