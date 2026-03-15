import { getDocumentsController, getDrawingsController } from "./document.controller.js";

export const documentRoutes = [
  {
    method: "GET",
    path: "/api/v1/documents",
    handler: getDocumentsController,
  },
  {
    method: "GET",
    path: "/api/v1/drawings",
    handler: getDrawingsController,
  },
];
