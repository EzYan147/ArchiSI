import { documentHttpAdapter } from "../../adapters/http/document.http";
import { documentMockAdapter } from "../../adapters/mock/document.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type DocumentAdapter = typeof documentMockAdapter;

const adapter: DocumentAdapter = resolveAdapter(documentMockAdapter, documentHttpAdapter, "DOCUMENT");

export const documentService = {
  getDrawings() {
    return adapter.getDrawings();
  },
  getDocuments() {
    return adapter.getDocuments();
  },
};
