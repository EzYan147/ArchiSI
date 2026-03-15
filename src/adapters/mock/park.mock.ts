import { smartParkMockData } from "./smartParkMockData";

export const parkMockAdapter = {
  async getParkSummary() {
    return smartParkMockData.station;
  },
  async getDeliveryProgress() {
    return smartParkMockData.maintenancePrograms;
  },
};
