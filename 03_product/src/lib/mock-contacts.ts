import type { Contact } from "./types";

/**
 * Hand-crafted mock pool of Indian B2B SaaS contacts.
 * Every name, company, domain and email here is fictional — the shape mirrors
 * what Apollo + Proxycurl + LinkedIn will return once wired up in week 2.
 * Each contact has a specific "recentSignal" that the email writer can hook into.
 */
export const mockContactPool: Contact[] = [
  {
    id: "ct_001",
    firstName: "Riya",
    lastName: "Menon",
    title: "Founder & CEO",
    email: "riya@fluxship.in",
    linkedinUrl: "https://www.linkedin.com/in/riya-menon-fluxship/",
    company: {
      name: "Fluxship",
      domain: "fluxship.in",
      city: "Bangalore",
      stage: "Series A",
      employeeCount: 68,
      industry: "Logistics SaaS",
      description: "Freight visibility platform for Indian D2C brands.",
      recentSignal:
        "Posted on LinkedIn 3 days ago about hiring 2 SDRs — 'our pipeline is bursting and we can't keep up with outreach'.",
    },
  },
  {
    id: "ct_002",
    firstName: "Arjun",
    lastName: "Patel",
    title: "Co-founder",
    email: "arjun@tribestack.com",
    linkedinUrl: "https://www.linkedin.com/in/arjun-patel-tribestack/",
    company: {
      name: "Tribestack",
      domain: "tribestack.com",
      city: "Mumbai",
      stage: "Seed",
      employeeCount: 22,
      industry: "Community SaaS",
      description: "Community-ops platform for Indian creator economy brands.",
      recentSignal:
        "Raised $3.2M seed round 11 days ago, led by Elevation. Hiring Head of Growth.",
    },
  },
  {
    id: "ct_003",
    firstName: "Shruti",
    lastName: "Nair",
    title: "Founder",
    email: "shruti@keyframe.cloud",
    linkedinUrl: "https://www.linkedin.com/in/shruti-nair-keyframe/",
    company: {
      name: "Keyframe",
      domain: "keyframe.cloud",
      city: "Pune",
      stage: "Series A",
      employeeCount: 54,
      industry: "DevTools",
      description:
        "Observability platform for data pipelines — Snowflake, Databricks, dbt.",
      recentSignal:
        "Tweeted 5 days ago: 'Outbound is a dark art. Spent ₹4L on an agency last quarter and got 2 meetings.'",
    },
  },
  {
    id: "ct_004",
    firstName: "Kabir",
    lastName: "Rastogi",
    title: "CEO",
    email: "kabir@sparkinvoice.com",
    linkedinUrl: "https://www.linkedin.com/in/kabir-rastogi-spark/",
    company: {
      name: "SparkInvoice",
      domain: "sparkinvoice.com",
      city: "Gurgaon",
      stage: "Series A",
      employeeCount: 91,
      industry: "Fintech SaaS",
      description:
        "GST-compliant invoicing + AR automation for Indian SMBs. ₹14 cr ARR.",
      recentSignal:
        "Hired 4 SDRs in Q3; 2 already quit per LinkedIn. Role reposted last week.",
    },
  },
  {
    id: "ct_005",
    firstName: "Meera",
    lastName: "Iyer",
    title: "Co-founder & COO",
    email: "meera@heliostrade.in",
    linkedinUrl: "https://www.linkedin.com/in/meera-iyer-helios/",
    company: {
      name: "HeliosTrade",
      domain: "heliostrade.in",
      city: "Bangalore",
      stage: "Seed",
      employeeCount: 19,
      industry: "Trade / Export SaaS",
      description:
        "Documentation + compliance platform for Indian MSME exporters.",
      recentSignal:
        "Wrote a LinkedIn post last week on how they get leads from IndiaMART manually — 'it's painful but it works'.",
    },
  },
  {
    id: "ct_006",
    firstName: "Rohan",
    lastName: "Desai",
    title: "Founder",
    email: "rohan@claritylabs.ai",
    linkedinUrl: "https://www.linkedin.com/in/rohan-desai-clarity/",
    company: {
      name: "Clarity Labs",
      domain: "claritylabs.ai",
      city: "Bangalore",
      stage: "Series A",
      employeeCount: 47,
      industry: "AI DevTools",
      description:
        "Evaluation + observability for LLM-powered products. Used by 80+ Indian AI startups.",
      recentSignal:
        "Posted a job for 'Founding GTM Engineer' 2 days ago. Explicitly mentions 'cold outbound is a weak spot'.",
    },
  },
  {
    id: "ct_007",
    firstName: "Ananya",
    lastName: "Sharma",
    title: "Head of Growth",
    email: "ananya@nestcommerce.com",
    linkedinUrl: "https://www.linkedin.com/in/ananya-sharma-nest/",
    company: {
      name: "NestCommerce",
      domain: "nestcommerce.com",
      city: "Noida",
      stage: "Series B",
      employeeCount: 142,
      industry: "Commerce SaaS",
      description:
        "Headless commerce platform for Indian D2C brands. Powers 400+ Shopify stores.",
      recentSignal:
        "Promoted from Growth Lead to Head of Growth 2 weeks ago. First team expansion is 3 SDRs.",
    },
  },
  {
    id: "ct_008",
    firstName: "Vikram",
    lastName: "Suresh",
    title: "Founder & CEO",
    email: "vikram@axonmetric.com",
    linkedinUrl: "https://www.linkedin.com/in/vikram-suresh-axon/",
    company: {
      name: "AxonMetric",
      domain: "axonmetric.com",
      city: "Hyderabad",
      stage: "Seed",
      employeeCount: 28,
      industry: "Analytics SaaS",
      description:
        "Product analytics for Indian fintechs. ~40 customers including 2 unicorns.",
      recentSignal:
        "Tweet thread 6 days ago: 'We tried Clay. Beautiful product. But every Indian data source is missing. Building our own enrichment layer was a mistake.'",
    },
  },
  {
    id: "ct_009",
    firstName: "Priya",
    lastName: "Bhatt",
    title: "Co-founder",
    email: "priya@loophr.in",
    linkedinUrl: "https://www.linkedin.com/in/priya-bhatt-loop/",
    company: {
      name: "LoopHR",
      domain: "loophr.in",
      city: "Bangalore",
      stage: "Seed",
      employeeCount: 15,
      industry: "HR SaaS",
      description:
        "Performance management + 1:1 tooling for Indian startups under 200 employees.",
      recentSignal:
        "Got into YC W27. Their application mentioned 'founder-led sales doesn't scale past 30 customers'.",
    },
  },
  {
    id: "ct_010",
    firstName: "Nikhil",
    lastName: "Reddy",
    title: "Founder",
    email: "nikhil@stackvault.dev",
    linkedinUrl: "https://www.linkedin.com/in/nikhil-reddy-stackvault/",
    company: {
      name: "StackVault",
      domain: "stackvault.dev",
      city: "Chennai",
      stage: "Series A",
      employeeCount: 63,
      industry: "DevTools",
      description:
        "Secrets management for engineering teams. Used by Postman, Razorpay, Freshworks.",
      recentSignal:
        "Posted a 2000-word LinkedIn article on 'why our SDR team isn't working' 4 days ago.",
    },
  },
  {
    id: "ct_011",
    firstName: "Aarushi",
    lastName: "Kapoor",
    title: "CEO",
    email: "aarushi@finweaver.in",
    linkedinUrl: "https://www.linkedin.com/in/aarushi-kapoor-finweaver/",
    company: {
      name: "FinWeaver",
      domain: "finweaver.in",
      city: "Mumbai",
      stage: "Series A",
      employeeCount: 72,
      industry: "Fintech SaaS",
      description: "Treasury automation for mid-market Indian companies.",
      recentSignal:
        "Hiring a VP of Sales after the previous one left last month. Pipeline mentioned as 'thin'.",
    },
  },
  {
    id: "ct_012",
    firstName: "Harsh",
    lastName: "Varma",
    title: "Founder",
    email: "harsh@echoops.com",
    linkedinUrl: "https://www.linkedin.com/in/harsh-varma-echo/",
    company: {
      name: "EchoOps",
      domain: "echoops.com",
      city: "Bangalore",
      stage: "Seed",
      employeeCount: 11,
      industry: "DevOps SaaS",
      description:
        "On-call alerting and incident management, PagerDuty alternative for Asian timezones.",
      recentSignal:
        "Public build-in-public post 10 days ago: 'Spent all of November on outbound. 300 cold emails. 2 replies. Need a better way.'",
    },
  },
];

type SimpleFilters = {
  location?: string[];
  stage?: string[];
  industry?: string[];
  companySize?: { min: number; max: number };
};

export function filterMockContacts(
  filters: SimpleFilters,
  limit = 10,
): Contact[] {
  const score = (c: Contact): number => {
    let s = 0;
    if (filters.location?.length) {
      const locs = filters.location.map((l) => l.toLowerCase());
      if (locs.some((l) => c.company.city.toLowerCase().includes(l))) s += 3;
    }
    if (filters.stage?.length) {
      const stages = filters.stage.map((s) => s.toLowerCase());
      if (stages.some((st) => c.company.stage.toLowerCase().includes(st))) s += 2;
    }
    if (filters.industry?.length) {
      const inds = filters.industry.map((i) => i.toLowerCase());
      if (inds.some((i) => c.company.industry.toLowerCase().includes(i))) s += 2;
    }
    if (filters.companySize) {
      if (
        c.company.employeeCount >= filters.companySize.min &&
        c.company.employeeCount <= filters.companySize.max
      ) {
        s += 1;
      }
    }
    return s;
  };

  const scored = mockContactPool
    .map((c) => ({ c, s: score(c) }))
    .sort((a, b) => b.s - a.s);

  const matched = scored.filter((x) => x.s > 0).map((x) => x.c);
  return (matched.length > 0 ? matched : mockContactPool).slice(0, limit);
}
