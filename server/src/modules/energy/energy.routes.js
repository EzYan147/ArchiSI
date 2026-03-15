import { getEnergyOverviewController } from "./energy.controller.js";

export const energyRoutes = [
  {
    method: "GET",
    path: "/api/v1/energy/overview",
    handler: getEnergyOverviewController,
  },
];
