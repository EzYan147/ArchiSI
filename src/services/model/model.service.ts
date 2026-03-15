import { modelHttpAdapter } from "../../adapters/http/model.http";
import { modelMockAdapter } from "../../adapters/mock/model.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type ModelAdapter = typeof modelMockAdapter;

const adapter: ModelAdapter = resolveAdapter(modelMockAdapter, modelHttpAdapter, "MODEL");

export const modelService = {
  getScene() {
    return adapter.getScene();
  },
  getIfcSnapshot() {
    return adapter.getIfcSnapshot();
  },
};
