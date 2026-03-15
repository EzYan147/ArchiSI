import type { CimSnapshot } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const cimHttpAdapter = {
  getCimSnapshot() {
    return httpClient.get<CimSnapshot>("/cim");
  },
};
