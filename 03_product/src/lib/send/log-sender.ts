import type { SendRequest, SendResult, Sender } from "./types";

export const logSender: Sender = {
  kind: "log",
  async send(req: SendRequest): Promise<SendResult> {
    console.log(
      `\n[pitchbird:log-sender] SIMULATED SEND\n` +
        `  From: ${req.fromName ?? ""} <${req.from}>\n` +
        `  To:   ${req.toName ?? ""} <${req.to}>\n` +
        `  Subj: ${req.subject}\n` +
        `  ---\n${req.body
          .split("\n")
          .map((l) => `  ${l}`)
          .join("\n")}\n` +
        `  --- (set SMTP_HOST in .env.local to send for real)\n`,
    );
    return { ok: true, messageId: `log-${Date.now()}` };
  },
};
