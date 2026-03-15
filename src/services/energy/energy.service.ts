import { energyHttpAdapter } from "../../adapters/http/energy.http";
import { energyMockAdapter } from "../../adapters/mock/energy.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type EnergyAdapter = typeof energyMockAdapter;

const adapter: EnergyAdapter = resolveAdapter(energyMockAdapter, energyHttpAdapter, "ENERGY");

export const energyService = {
  getEnergySnapshot() {
    return adapter.getEnergySnapshot();
  },
};
