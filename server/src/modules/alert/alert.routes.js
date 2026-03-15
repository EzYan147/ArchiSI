import { ackAlertController, getAlertsController } from "./alert.controller.js";

export const alertRoutes = [
  {
    method: "GET",
    path: "/api/v1/alerts",
    handler: getAlertsController,
  },
  {
    method: "POST",
    path: "/api/v1/alerts/:alertId/ack",
    handler: ackAlertController,
  },
];
