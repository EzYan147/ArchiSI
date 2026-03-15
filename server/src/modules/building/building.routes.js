import { getBuildingDetailController, getBuildingsController } from "./building.controller.js";

export const buildingRoutes = [
  {
    method: "GET",
    path: "/api/v1/zones",
    handler: getBuildingsController,
  },
  {
    method: "GET",
    path: "/api/v1/zones/:zoneId",
    handler: getBuildingDetailController,
  },
];
