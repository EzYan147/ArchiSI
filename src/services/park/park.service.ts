import { parkHttpAdapter } from "../../adapters/http/park.http";
import { parkMockAdapter } from "../../adapters/mock/park.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type ParkAdapter = typeof parkMockAdapter;

const adapter: ParkAdapter = resolveAdapter(parkMockAdapter, parkHttpAdapter, "STATION");

export const parkService = {
  getParkSummary() {
    return adapter.getParkSummary();
  },
  getDeliveryProgress() {
    return adapter.getDeliveryProgress();
  },
};
