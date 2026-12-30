import { anthropic, estimateCostUsd, extractJson, extractText, MODELS } from "./claude";
import type { Contact, GeneratedEmail, SenderProfile } from "./types";

const WRITER_SYSTEM = `You write cold emails for Indian B2B outbound. You are writing on behalf of {{SENDER_NAME}}, {{SENDER_ROLE}} of {{SENDER_COMPANY}}.

{{SENDER_COMPANY}} is: {{PRODUCT_ONELINER}}

Rules:
1. 60-90 words total. Mobile-first. Short sentences. No fluff.
2. Line 1 = a specific hook from the recipient's recent signal. NOT a generic compliment.
3. Line 2-3 = tie their pain to {{SENDER_COMPANY}}. Use the exact language of Indian B2B founders.
4. Line 4 = one clear ask — a 15-min call next week. Include {{CAL_LINK}}.
5. Signoff: just the first name. No multi-line signature.
6. Never use: "transform", "empower", "leverage", "unleash", "revolutionize", "synergy", "circle back", "touch base", "AI-powered", "hope this finds you well".
7. Never use em dashes. One per email max.
8. Never use curly-brace placeholders in the final output. Fully written only.
9. The subject line must be lowercase, under 50 chars, and feel like an internal note — not a marketing line.

Output format: JSON only. No prose, no markdown.
{
  "subject": string,
  "body": string,       // use \\n for line breaks, no HTML
  "hookUsed": string    // 10-word description of what specific hook you anchored on
}`;

const USER_TEMPLATE = `Write a cold email to this contact.

Contact:
- Name: {{FIRST_NAME}} {{LAST_NAME}}
- Role: {{TITLE}}
- Company: {{COMPANY_NAME}} ({{COMPANY_DOMAIN}})
- Location: {{CITY}}
- Stage: {{STAGE}} ({{SIZE}} employees)
- What the company does: {{DESCRIPTION}}
- Recent signal to hook on: {{SIGNAL}}

Sender: {{SENDER_NAME}}
Cal link: {{CAL_LINK}}`;

function render(template: string, vars: Record<string, string>): string {
  return template.replace(/{{(\w+)}}/g, (_, key) => vars[key] ?? "");
}

export async function writeEmail(
  contact: Contact,
  sender: SenderProfile,
): Promise<{ email: GeneratedEmail; costUsd: number }> {
  const system = render(WRITER_SYSTEM, {
    SENDER_NAME: sender.name,
    SENDER_ROLE: sender.role,
    SENDER_COMPANY: sender.company,
    PRODUCT_ONELINER: sender.productOneLiner,
    CAL_LINK: sender.calLink,
  });

  const user = render(USER_TEMPLATE, {
    FIRST_NAME: contact.firstName,
    LAST_NAME: contact.lastName,
    TITLE: contact.title,
    COMPANY_NAME: contact.company.name,
    COMPANY_DOMAIN: contact.company.domain,
    CITY: contact.company.city,
    STAGE: contact.company.stage,
    SIZE: String(contact.company.employeeCount),
    DESCRIPTION: contact.company.description,
    SIGNAL: contact.company.recentSignal,
    SENDER_NAME: sender.name,
    CAL_LINK: sender.calLink,
  });

  const response = await anthropic.messages.create({
    model: MODELS.smart,
    max_tokens: 700,
    system,
    messages: [{ role: "user", content: user }],
  });

  const text = extractText(response);
  const parsed = extractJson<{ subject: string; body: string; hookUsed: string }>(text);

  const email: GeneratedEmail = {
    contactId: contact.id,
    subject: parsed.subject,
    body: parsed.body,
    hookUsed: parsed.hookUsed,
  };

  const costUsd = estimateCostUsd(MODELS.smart, {
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  });

  return { email, costUsd };
}

export async function writeEmailsForContacts(
  contacts: Contact[],
  sender: SenderProfile,
): Promise<{ emails: GeneratedEmail[]; costUsd: number }> {
  const results = await Promise.all(contacts.map((c) => writeEmail(c, sender)));
  const emails = results.map((r) => r.email);
  const costUsd = results.reduce((sum, r) => sum + r.costUsd, 0);
  return { emails, costUsd };
}
