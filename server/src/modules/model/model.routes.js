import {
  getIfcController,
  getModelDetailController,
  getModelFloorsController,
  getModelsController,
  getSceneController,
} from "./model.controller.js";

export const modelRoutes = [
  {
    method: "GET",
    path: "/api/v1/models",
    handler: getModelsController,
  },
  {
    method: "GET",
    path: "/api/v1/models/scene",
    handler: getSceneController,
  },
  {
    method: "GET",
    path: "/api/v1/models/ifc",
    handler: getIfcController,
  },
  {
    method: "GET",
    path: "/api/v1/models/:modelId",
    handler: getModelDetailController,
  },
  {
    method: "GET",
    path: "/api/v1/models/:modelId/floors",
    handler: getModelFloorsController,
  },
];
