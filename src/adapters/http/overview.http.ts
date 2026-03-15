import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const overviewHttpAdapter = {
  getOverviewSnapshot() {
    return httpClient.get<OverviewSnapshot>("/overview");
  },
};
