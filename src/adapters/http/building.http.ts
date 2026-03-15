import type { BuildingItem } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const buildingHttpAdapter = {
  getBuildings() {
    return httpClient.get<BuildingItem[]>("/zones");
  },
};
