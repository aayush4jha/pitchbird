import type { Contact, IcpFilters } from "../types";

export type SourceRequest = {
  filters: IcpFilters;
  limit: number;
};

export type SourceResult = {
  contacts: Contact[];
  providerUsed: "apollo" | "proxycurl" | "mock";
  costUsd?: number;
};

export interface Sourcer {
  readonly name: "apollo" | "proxycurl" | "mock";
  source(req: SourceRequest): Promise<SourceResult>;
}
