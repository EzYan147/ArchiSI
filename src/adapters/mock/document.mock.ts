import { smartParkMockData } from "./smartParkMockData";

export const documentMockAdapter = {
  async getDrawings() {
    return smartParkMockData.drawings;
  },
  async getDocuments() {
    return smartParkMockData.documents;
  },
};
