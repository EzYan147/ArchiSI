import { leaseHttpAdapter } from "../../adapters/http/lease.http";
import { leaseMockAdapter } from "../../adapters/mock/lease.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type LeaseAdapter = typeof leaseMockAdapter;

const adapter: LeaseAdapter = resolveAdapter(leaseMockAdapter, leaseHttpAdapter, "WORKORDER");

export const leaseService = {
  getLeases() {
    return adapter.getLeases();
  },
  getLeads() {
    return adapter.getLeads();
  },
};
