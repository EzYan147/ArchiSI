import { miniAppHttpAdapter } from "../../adapters/http/miniapp.http";
import { miniAppMockAdapter } from "../../adapters/mock/miniapp.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type MiniAppAdapter = typeof miniAppMockAdapter;

const adapter: MiniAppAdapter = resolveAdapter(miniAppMockAdapter, miniAppHttpAdapter, "MOBILE_INSPECTION");

export const miniAppService = {
  getMiniAppSnapshot() {
    return adapter.getMiniAppSnapshot();
  },
};
