import { smartParkMockData } from "./smartParkMockData";

export const leaseMockAdapter = {
  async getLeases() {
    return smartParkMockData.workOrders;
  },
  async getLeads() {
    return smartParkMockData.maintenancePlans;
  },
};
