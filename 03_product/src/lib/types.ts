export type IcpFilters = {
  location: string[];
  stage: string[];
  companySize: { min: number; max: number };
  industry: string[];
  signals: string[];
  roles: string[];
  summary: string;
};

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  linkedinUrl: string;
  company: {
    name: string;
    domain: string;
    city: string;
    stage: string;
    employeeCount: number;
    industry: string;
    description: string;
    recentSignal: string;
  };
};

export type SenderProfile = {
  name: string;
  role: string;
  company: string;
  productOneLiner: string;
  linkedinUrl: string;
  email: string;
  calLink: string;
};

export type GeneratedEmail = {
  contactId: string;
  subject: string;
  body: string;
  hookUsed: string;
};

export type CampaignResult = {
  filters: IcpFilters;
  contacts: Contact[];
  emails: GeneratedEmail[];
  costUsd: number;
};
