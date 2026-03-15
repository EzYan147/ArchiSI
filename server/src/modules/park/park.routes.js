import { getDeliveryProgressController, getParkSummaryController } from "./park.controller.js";

export const parkRoutes = [
  {
    method: "GET",
    path: "/api/v1/station/summary",
    handler: getParkSummaryController,
  },
  {
    method: "GET",
    path: "/api/v1/station/maintenance-programs",
    handler: getDeliveryProgressController,
  },
];
