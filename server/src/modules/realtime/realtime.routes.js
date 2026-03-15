import { getRealtimeBootstrapController } from "./realtime.controller.js";

export const realtimeRoutes = [
  {
    method: "GET",
    path: "/api/v1/realtime/bootstrap",
    handler: getRealtimeBootstrapController,
  },
];
