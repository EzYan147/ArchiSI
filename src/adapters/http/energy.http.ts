import type { EnergySnapshot } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const energyHttpAdapter = {
  getEnergySnapshot() {
    return httpClient.get<EnergySnapshot>("/energy/overview");
  },
};
