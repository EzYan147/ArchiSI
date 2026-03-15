import { energyOverviewData } from "./energy.data.js";

export function getEnergyOverview() {
  return JSON.parse(JSON.stringify(energyOverviewData));
}
