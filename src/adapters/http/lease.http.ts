import type { LeadItem, LeaseItem } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const leaseHttpAdapter = {
  getLeases() {
    return httpClient.get<LeaseItem[]>("/work-orders");
  },
  getLeads() {
    return httpClient.get<LeadItem[]>("/maintenance-plans");
  },
};
