import {
  anthropic,
  estimateCostUsd,
  extractJson,
  extractText,
  MODELS,
} from "../claude";

export type ReplyIntent =
  | "interested"
  | "not_interested"
  | "unsubscribe"
  | "out_of_office"
  | "forward_internal"
  | "other";

export type ReplyClassification = {
  intent: ReplyIntent;
  confidence: number;
  summary: string;
  suggestedReply: string | null;
  bookingCue: boolean;
};

const SYSTEM = `You are a sales reply classifier. You read a reply to a cold outbound email and decide what it means for the sender.

Return ONLY JSON — no prose, no markdown fences — matching:

{
  "intent": "interested" | "not_interested" | "unsubscribe" | "out_of_office" | "forward_internal" | "other",
  "confidence": number between 0 and 1,
  "summary": string,  // one sentence, max 20 words, plain English
  "suggestedReply": string | null,  // short next-step reply drafted on behalf of the sender, or null if no reply needed
  "bookingCue": boolean  // true if the recipient implied they want a meeting
}

Rules for "suggestedReply":
- If intent = "interested" and bookingCue = true → "Great — [Cal.com link] has my calendar. Grab any 15-min slot that works."
- If intent = "interested" (no explicit booking) → ask 1 clarifying question; propose a 15-min call next week.
- If intent = "not_interested" → polite one-liner, offer to ping again in 3 months.
- If intent = "unsubscribe" → "Totally understood — you won't hear from me again."
- If intent = "out_of_office" → null (nothing to say).
- If intent = "forward_internal" → "Thanks for the forward — happy to loop in [name] directly if useful."
- If intent = "other" → null.`;

const USER_TEMPLATE = `Original cold email subject: {{SUBJECT}}

Original cold email body:
{{BODY}}

Reply received from recipient:
{{REPLY}}`;

function render(template: string, vars: Record<string, string>): string {
  return template.replace(/{{(\w+)}}/g, (_, k) => vars[k] ?? "");
}

export async function classifyReply(input: {
  originalSubject: string;
  originalBody: string;
  replyText: string;
}): Promise<{ classification: ReplyClassification; costUsd: number }> {
  const response = await anthropic.messages.create({
    model: MODELS.fast,
    max_tokens: 600,
    system: SYSTEM,
    messages: [
      {
        role: "user",
        content: render(USER_TEMPLATE, {
          SUBJECT: input.originalSubject,
          BODY: input.originalBody,
          REPLY: input.replyText,
        }),
      },
    ],
  });

  const text = extractText(response);
  const classification = extractJson<ReplyClassification>(text);

  const costUsd = estimateCostUsd(MODELS.fast, {
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  });

  return { classification, costUsd };
}
