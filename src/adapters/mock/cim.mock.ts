import { smartParkMockData } from "./smartParkMockData";

export const cimMockAdapter = {
  async getCimSnapshot() {
    return smartParkMockData.cim;
  },
};
