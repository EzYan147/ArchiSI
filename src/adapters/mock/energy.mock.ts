import { smartParkMockData } from "./smartParkMockData";

export const energyMockAdapter = {
  async getEnergySnapshot() {
    return smartParkMockData.energy;
  },
};
