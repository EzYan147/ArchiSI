import { getCamerasController, getDevicesController } from "./device.controller.js";

export const deviceRoutes = [
  {
    method: "GET",
    path: "/api/v1/devices",
    handler: getDevicesController,
  },
  {
    method: "GET",
    path: "/api/v1/cameras",
    handler: getCamerasController,
  },
];
