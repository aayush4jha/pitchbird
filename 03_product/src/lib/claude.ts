import Anthropic from "@anthropic-ai/sdk";

if (!process.env.ANTHROPIC_API_KEY) {
  console.warn(
    "[pitchbird] ANTHROPIC_API_KEY not set — Claude calls will fail. Copy .env.example to .env.local.",
  );
}

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? "",
});

export const MODELS = {
  fast: "claude-haiku-5-5",
  smart: "claude-sonnet-5-6",
} as const;

export type ClaudeUsage = {
  inputTokens: number;
  outputTokens: number;
};

const PRICES_PER_MTOK: Record<string, { input: number; output: number }> = {
  "claude-haiku-5-5": { input: 1.0, output: 5.0 },
  "claude-sonnet-5-6": { input: 3.0, output: 15.0 },
};

export function estimateCostUsd(model: string, usage: ClaudeUsage): number {
  const price = PRICES_PER_MTOK[model] ?? { input: 3, output: 15 };
  return (
    (usage.inputTokens / 1_000_000) * price.input +
    (usage.outputTokens / 1_000_000) * price.output
  );
}

export function extractText(message: Anthropic.Message): string {
  const block = message.content.find((c) => c.type === "text");
  if (!block || block.type !== "text") {
    throw new Error("No text block in Claude response");
  }
  return block.text;
}

export function extractJson<T>(text: string): T {
  const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const raw = match ? match[1] : text;
  try {
    return JSON.parse(raw) as T;
  } catch (err) {
    throw new Error(`Failed to parse JSON from Claude output: ${(err as Error).message}`);
  }
}
