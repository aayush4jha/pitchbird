export type SendRequest = {
  to: string;
  toName?: string;
  from: string;
  fromName?: string;
  subject: string;
  body: string;
  replyTo?: string;
};

export type SendResult = { ok: true; messageId: string } | { ok: false; error: string };

export interface Sender {
  readonly kind: "smtp" | "log";
  send(req: SendRequest): Promise<SendResult>;
}
