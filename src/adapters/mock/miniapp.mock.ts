import { smartParkMockData } from "./smartParkMockData";

export const miniAppMockAdapter = {
  async getMiniAppSnapshot() {
    return smartParkMockData.mobileInspection;
  },
};
