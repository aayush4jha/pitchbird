import nodemailer, { type Transporter } from "nodemailer";
import type { SendRequest, SendResult, Sender } from "./types";

type GlobalWithTransport = typeof globalThis & { __pitchbirdSmtp?: Transporter };
const g = globalThis as GlobalWithTransport;

function getTransport(): Transporter {
  if (g.__pitchbirdSmtp) return g.__pitchbirdSmtp;
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: (process.env.SMTP_SECURE ?? "true") === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  g.__pitchbirdSmtp = t;
  return t;
}

function formatAddress(email: string, name?: string): string {
  if (!name) return email;
  const quoted = name.replace(/"/g, "'");
  return `"${quoted}" <${email}>`;
}

export const smtpSender: Sender = {
  kind: "smtp",
  async send(req: SendRequest): Promise<SendResult> {
    const from =
      process.env.SMTP_FROM ?? formatAddress(req.from, req.fromName);
    try {
      const info = await getTransport().sendMail({
        from,
        to: formatAddress(req.to, req.toName),
        replyTo: req.replyTo,
        subject: req.subject,
        text: req.body,
      });
      return { ok: true, messageId: info.messageId };
    } catch (err) {
      return { ok: false, error: (err as Error).message };
    }
  },
};
