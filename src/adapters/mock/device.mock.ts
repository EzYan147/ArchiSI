import { smartParkMockData } from "./smartParkMockData";

export const deviceMockAdapter = {
  async getDevices() {
    return smartParkMockData.devices;
  },
  async getCameras() {
    return smartParkMockData.cameras;
  },
};
