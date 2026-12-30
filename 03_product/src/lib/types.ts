export type IcpFilters = {
  location: string[];
  stage: string[];
  companySize: { min: number; max: number };
  industry: string[];
  signals: string[];
  roles: string[];
  summary: string;
};

export type Company = {
  name: string;
  domain: string;
  city: string;
  stage: string;
  employeeCount: number;
  industry: string;
  description: string;
  recentSignal: string;
};

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  linkedinUrl: string;
  company: Company;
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

export type EmailStatus =
  | "draft"
  | "approved"
  | "sent"
  | "replied"
  | "booked"
  | "bounced"
  | "unsubscribed";

export type DraftEmail = {
  contactId: string;
  subject: string;
  body: string;
  hookUsed: string;
};

export type GeneratedEmail = {
  id: string;
  campaignId: string;
  contactId: string;
  step: number;
  subject: string;
  body: string;
  hookUsed: string;
  status: EmailStatus;
  sentAt: string | null;
  updatedAt: string;
};

export type Campaign = {
  id: string;
  name: string;
  description: string;
  filters: IcpFilters;
  costUsd: number;
  createdAt: string;
};

export type CampaignWithStats = Campaign & {
  contactCount: number;
  emailCount: number;
  sentCount: number;
  repliedCount: number;
  bookedCount: number;
};

export type CampaignDetail = {
  campaign: Campaign;
  contacts: Contact[];
  emails: GeneratedEmail[];
};

export type DashboardStats = {
  totalCampaigns: number;
  totalContacts: number;
  totalEmails: number;
  totalCostUsd: number;
  sentCount: number;
  repliedCount: number;
  bookedCount: number;
};
