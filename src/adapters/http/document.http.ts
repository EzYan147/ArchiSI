import type { DocumentItem, DrawingItem } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const documentHttpAdapter = {
  getDrawings() {
    return httpClient.get<DrawingItem[]>("/drawings");
  },
  getDocuments() {
    return httpClient.get<DocumentItem[]>("/documents");
  },
};
