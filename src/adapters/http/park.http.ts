import type { DeliveryStage, ParkSummary } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const parkHttpAdapter = {
  getParkSummary() {
    return httpClient.get<ParkSummary>("/station/summary");
  },
  getDeliveryProgress() {
    return httpClient.get<DeliveryStage[]>("/station/maintenance-programs");
  },
};
