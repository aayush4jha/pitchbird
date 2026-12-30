import { randomUUID } from "node:crypto";
import type { Contact } from "../types";
import type { SourceRequest, SourceResult, Sourcer } from "./types";

/**
 * Apollo.io adapter.
 *
 * Uses the mixed_people/search endpoint. Key is set via APOLLO_API_KEY.
 * Docs: https://apolloio.github.io/apollo-api-docs/
 *
 * Cost at Jan 2027 reseller pricing: ~$0.03 per contact enriched with email.
 *
 * NOTE: Apollo's Indian B2B data is incomplete. This adapter still works — it
 * will return fewer contacts for India-specific filters. Pair with Proxycurl
 * or IndiaMART scrape in week 3 for full coverage.
 */

const APOLLO_API = "https://api.apollo.io/v1";

type ApolloPerson = {
  id: string;
  first_name: string;
  last_name: string;
  title: string;
  email?: string;
  linkedin_url?: string;
  organization?: {
    name?: string;
    website_url?: string;
    primary_domain?: string;
    city?: string;
    latest_funding_stage?: string;
    estimated_num_employees?: number;
    industry?: string;
    short_description?: string;
  };
};

type ApolloSearchResponse = {
  people?: ApolloPerson[];
  pagination?: { page: number; total_entries: number };
};

function stageToApolloFunding(stages: string[]): string[] | undefined {
  if (!stages.length) return undefined;
  const map: Record<string, string> = {
    "pre-seed": "Angel",
    seed: "Seed",
    "series a": "Series A",
    "series b": "Series B",
    "series c+": "Series C",
  };
  return stages
    .map((s) => map[s.toLowerCase()])
    .filter((x): x is string => Boolean(x));
}

async function search(
  apiKey: string,
  req: SourceRequest,
): Promise<ApolloPerson[]> {
  const body: Record<string, unknown> = {
    page: 1,
    per_page: req.limit,
    person_titles: req.filters.roles.length
      ? req.filters.roles
      : ["Founder", "CEO", "Co-founder"],
    person_locations: req.filters.location.map((l) => `${l}, India`),
    organization_num_employees_ranges: [
      `${req.filters.companySize.min},${req.filters.companySize.max}`,
    ],
  };

  const fundingStages = stageToApolloFunding(req.filters.stage);
  if (fundingStages?.length) {
    body.organization_latest_funding_stage_cd = fundingStages;
  }
  if (req.filters.industry.length) {
    body.q_organization_keyword_tags = req.filters.industry;
  }

  const res = await fetch(`${APOLLO_API}/mixed_people/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "Cache-Control": "no-cache",
      "X-Api-Key": apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Apollo search failed (${res.status}): ${txt.slice(0, 200)}`);
  }
  const json = (await res.json()) as ApolloSearchResponse;
  return json.people ?? [];
}

function mapPerson(p: ApolloPerson, signalHint: string): Contact | null {
  if (!p.email || !p.organization) return null;
  const org = p.organization;
  return {
    id: p.id ?? `ct_${randomUUID().slice(0, 12)}`,
    firstName: p.first_name ?? "",
    lastName: p.last_name ?? "",
    title: p.title ?? "",
    email: p.email,
    linkedinUrl: p.linkedin_url ?? "",
    company: {
      name: org.name ?? "",
      domain: org.primary_domain ?? org.website_url ?? "",
      city: org.city ?? "",
      stage: org.latest_funding_stage ?? "",
      employeeCount: org.estimated_num_employees ?? 0,
      industry: org.industry ?? "",
      description: org.short_description ?? "",
      recentSignal: signalHint,
    },
  };
}

export const apolloSourcer: Sourcer = {
  name: "apollo",
  async source(req: SourceRequest): Promise<SourceResult> {
    const key = process.env.APOLLO_API_KEY;
    if (!key) throw new Error("APOLLO_API_KEY not set.");

    const people = await search(key, req);
    const signalHint =
      req.filters.signals.join("; ") ||
      "No specific signal from Apollo — Proxycurl enrichment will add one.";

    const contacts = people
      .map((p) => mapPerson(p, signalHint))
      .filter((x): x is Contact => x !== null);

    return {
      contacts,
      providerUsed: "apollo",
      costUsd: contacts.length * 0.03,
    };
  },
};
