import { smartParkMockData } from "./smartParkMockData";

export const modelMockAdapter = {
  async getScene() {
    return smartParkMockData.scene;
  },
  async getIfcSnapshot() {
    return smartParkMockData.ifc;
  },
};
