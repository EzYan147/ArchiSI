import { getCimController } from "./cim.controller.js";

export const cimRoutes = [
  {
    method: "GET",
    path: "/api/v1/cim",
    handler: getCimController,
  },
];
