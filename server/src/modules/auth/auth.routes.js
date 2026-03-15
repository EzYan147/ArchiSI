import { getSessionController } from "./auth.controller.js";

export const authRoutes = [
  {
    method: "GET",
    path: "/api/v1/me",
    handler: getSessionController,
  },
];
