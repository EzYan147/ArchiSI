import type { RealtimeBootstrap } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const realtimeHttpAdapter = {
  getRealtimeBootstrap(stationId: string) {
    return httpClient.get<RealtimeBootstrap>(`/realtime/bootstrap?stationId=${encodeURIComponent(stationId)}`);
  },
};
