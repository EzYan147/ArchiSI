import type { MiniAppSnapshot } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const miniAppHttpAdapter = {
  getMiniAppSnapshot() {
    return httpClient.get<MiniAppSnapshot>("/mobile-inspection/overview");
  },
};
