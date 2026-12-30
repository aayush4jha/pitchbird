import { apolloSourcer } from "./apollo";
import { mockSourcer } from "./mock";
import { enrichWithLinkedIn } from "./proxycurl";
import type { SourceRequest, SourceResult } from "./types";

/**
 * Picks a source backend based on env:
 *   APOLLO_API_KEY set           → Apollo (real Indian B2B data where available)
 *   APOLLO_API_KEY + PROXYCURL   → Apollo → enriched with Proxycurl LinkedIn signal
 *   neither set                  → 12-contact hand-crafted Indian B2B mock pool
 *
 * No bootstrap-time knowledge of API keys needed — we check at call time.
 */
export async function sourceContacts(req: SourceRequest): Promise<SourceResult> {
  if (process.env.APOLLO_API_KEY) {
    const base = await apolloSourcer.source(req);
    if (process.env.PROXYCURL_API_KEY) {
      const enriched = await enrichWithLinkedIn(base.contacts);
      return {
        contacts: enriched.contacts,
        providerUsed: "proxycurl",
        costUsd: (base.costUsd ?? 0) + enriched.costUsd,
      };
    }
    return base;
  }
  return mockSourcer.source(req);
}

export type { SourceRequest, SourceResult } from "./types";
