import { realtimeHttpAdapter } from "../../adapters/http/realtime.http";
import { realtimeMockAdapter } from "../../adapters/mock/realtime.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type RealtimeAdapter = typeof realtimeMockAdapter;

const adapter: RealtimeAdapter = resolveAdapter(realtimeMockAdapter, realtimeHttpAdapter, "REALTIME");

export const realtimeService = {
  getRealtimeBootstrap(stationId: string) {
    return adapter.getRealtimeBootstrap(stationId);
  },
};
