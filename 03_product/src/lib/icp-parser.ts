import { anthropic, estimateCostUsd, extractJson, extractText, MODELS } from "./claude";
import type { IcpFilters } from "./types";

const PARSE_PROMPT = `You convert a founder's plain-English description of their ideal customer into a structured filter object for a B2B sourcing pipeline that targets Indian B2B SaaS and services companies.

Return ONLY a JSON object (no prose, no markdown) matching this exact shape:

{
  "location": string[],        // Indian cities, e.g. ["Bangalore", "Mumbai"]. Empty [] if unspecified.
  "stage": string[],           // "Pre-seed" | "Seed" | "Series A" | "Series B" | "Series C+". Empty [] if unspecified.
  "companySize": { "min": number, "max": number },   // employee count. Default {min: 10, max: 500}.
  "industry": string[],        // e.g. ["Fintech SaaS", "DevTools", "HR SaaS"]. Empty [] if broad.
  "signals": string[],         // intent signals, e.g. ["hiring sdr", "recently funded", "founder-led sales"]
  "roles": string[],           // target roles at the company. Default ["Founder", "CEO", "Co-founder"].
  "summary": string            // one-sentence restatement of the ICP in 20 words or fewer
}

Rules:
- If the founder says "Series A SaaS in Bangalore hiring sales", set stage=["Series A"], location=["Bangalore"], signals=["hiring sdr"].
- Infer sensibly but don't invent. If size isn't mentioned, use {min: 10, max: 500}.
- Always output valid JSON. No trailing commas. No comments.`;

export async function parseIcp(
  description: string,
): Promise<{ filters: IcpFilters; costUsd: number }> {
  const response = await anthropic.messages.create({
    model: MODELS.fast,
    max_tokens: 800,
    system: PARSE_PROMPT,
    messages: [{ role: "user", content: description }],
  });

  const text = extractText(response);
  const filters = extractJson<IcpFilters>(text);

  const costUsd = estimateCostUsd(MODELS.fast, {
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  });

  return { filters, costUsd };
}
