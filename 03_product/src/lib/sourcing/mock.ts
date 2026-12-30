import { filterMockContacts } from "../mock-contacts";
import type { SourceRequest, SourceResult, Sourcer } from "./types";

export const mockSourcer: Sourcer = {
  name: "mock",
  async source(req: SourceRequest): Promise<SourceResult> {
    const contacts = filterMockContacts(
      {
        location: req.filters.location,
        stage: req.filters.stage,
        industry: req.filters.industry,
        companySize: req.filters.companySize,
      },
      req.limit,
    );
    return { contacts, providerUsed: "mock" };
  },
};
