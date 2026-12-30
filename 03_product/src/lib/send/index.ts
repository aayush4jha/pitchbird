import { logSender } from "./log-sender";
import { smtpSender } from "./smtp-sender";
import type { Sender } from "./types";

export function getSender(): Sender {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return smtpSender;
  }
  return logSender;
}

export type { SendRequest, SendResult, Sender } from "./types";
