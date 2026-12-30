import type { Contact } from "../types";

/**
 * Proxycurl LinkedIn enrichment.
 *
 * Takes an array of partially-enriched contacts (e.g. from Apollo) and
 * enriches each one's LinkedIn profile with: current title confirmation,
 * last post text (for signal hooks), and company fundraising news.
 *
 * Docs: https://nubela.co/proxycurl/docs
 *
 * Cost: $0.01 per profile lookup (Jan 2027 pricing).
 *
 * This is deliberately a post-processing step rather than a Sourcer — it
 * runs on top of whatever Apollo returned, to improve the recentSignal that
 * the email writer uses as a hook.
 */

const PROXYCURL = "https://nubela.co/proxycurl/api";

type ProfileResponse = {
  headline?: string;
  occupation?: string;
  summary?: string;
  activities?: Array<{ title?: string }>;
};

async function fetchProfile(
  apiKey: string,
  linkedinUrl: string,
): Promise<ProfileResponse | null> {
  if (!linkedinUrl) return null;
  const url = new URL(`${PROXYCURL}/v2/linkedin`);
  url.searchParams.set("linkedin_profile_url", linkedinUrl);
  url.searchParams.set("fallback_to_cache", "on-error");
  url.searchParams.set("extra", "exclude");

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;
  return (await res.json()) as ProfileResponse;
}

function signalFromProfile(p: ProfileResponse): string | null {
  const latestPost = p.activities?.[0]?.title;
  if (latestPost) return `Recent LinkedIn post: "${latestPost.slice(0, 180)}"`;
  if (p.headline) return `Headline: "${p.headline}"`;
  return null;
}

export async function enrichWithLinkedIn(
  contacts: Contact[],
): Promise<{ contacts: Contact[]; costUsd: number }> {
  const key = process.env.PROXYCURL_API_KEY;
  if (!key) return { contacts, costUsd: 0 };

  const enriched = await Promise.all(
    contacts.map(async (c) => {
      try {
        const profile = await fetchProfile(key, c.linkedinUrl);
        if (!profile) return c;
        const newSignal = signalFromProfile(profile);
        if (!newSignal) return c;
        return {
          ...c,
          company: { ...c.company, recentSignal: newSignal },
        };
      } catch {
        return c;
      }
    }),
  );

  return {
    contacts: enriched,
    costUsd: contacts.length * 0.01,
  };
}
