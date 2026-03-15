import type { IfcSnapshot, ModelScene } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const modelHttpAdapter = {
  getScene() {
    return httpClient.get<ModelScene>("/models/scene");
  },
  getIfcSnapshot() {
    return httpClient.get<IfcSnapshot>("/models/ifc");
  },
};
