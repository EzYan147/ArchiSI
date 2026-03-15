import { getLeadsController, getLeasesController } from "./lease.controller.js";

export const leaseRoutes = [
  {
    method: "GET",
    path: "/api/v1/work-orders",
    handler: getLeasesController,
  },
  {
    method: "GET",
    path: "/api/v1/maintenance-plans",
    handler: getLeadsController,
  },
];
