import { overviewHttpAdapter } from "../../adapters/http/overview.http";
import { overviewMockAdapter } from "../../adapters/mock/overview.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type OverviewAdapter = typeof overviewMockAdapter;

const adapter: OverviewAdapter = resolveAdapter(overviewMockAdapter, overviewHttpAdapter, "OVERVIEW");

export const overviewService = {
  getOverviewSnapshot() {
    return adapter.getOverviewSnapshot();
  },
};
