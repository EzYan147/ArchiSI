import { buildingHttpAdapter } from "../../adapters/http/building.http";
import { buildingMockAdapter } from "../../adapters/mock/building.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type BuildingAdapter = typeof buildingMockAdapter;

const adapter: BuildingAdapter = resolveAdapter(buildingMockAdapter, buildingHttpAdapter, "ZONE");

export const buildingService = {
  getBuildings() {
    return adapter.getBuildings();
  },
};
