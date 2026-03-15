import { getMiniAppOverviewController } from "./miniapp.controller.js";

export const miniAppRoutes = [
  {
    method: "GET",
    path: "/api/v1/mobile-inspection/overview",
    handler: getMiniAppOverviewController,
  },
];
