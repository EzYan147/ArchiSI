import { smartParkMockData } from "./smartParkMockData";

export const buildingMockAdapter = {
  async getBuildings() {
    return smartParkMockData.zones;
  },
};
