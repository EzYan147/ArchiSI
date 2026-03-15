import { getOverviewController } from "./overview.controller.js";

export const overviewRoutes = [
  {
    method: "GET",
    path: "/api/v1/overview",
    handler: getOverviewController,
  },
];
