import http from "node:http";
import { sendError, sendJson } from "../common/http/sendJson.js";
import { alertRoutes } from "../modules/alert/alert.routes.js";
import { authRoutes } from "../modules/auth/auth.routes.js";
import { buildingRoutes } from "../modules/building/building.routes.js";
import { cimRoutes } from "../modules/cim/cim.routes.js";
import { deviceRoutes } from "../modules/device/device.routes.js";
import { documentRoutes } from "../modules/document/document.routes.js";
import { energyRoutes } from "../modules/energy/energy.routes.js";
import { leaseRoutes } from "../modules/lease/lease.routes.js";
import { miniAppRoutes } from "../modules/miniapp/miniapp.routes.js";
import { modelRoutes } from "../modules/model/model.routes.js";
import { overviewRoutes } from "../modules/overview/overview.routes.js";
import { parkRoutes } from "../modules/park/park.routes.js";
import { realtimeRoutes } from "../modules/realtime/realtime.routes.js";

const routes = [
  ...alertRoutes,
  ...authRoutes,
  ...buildingRoutes,
  ...cimRoutes,
  ...deviceRoutes,
  ...documentRoutes,
  ...energyRoutes,
  ...leaseRoutes,
  ...miniAppRoutes,
  ...modelRoutes,
  ...overviewRoutes,
  ...parkRoutes,
  ...realtimeRoutes,
  {
    method: "GET",
    path: "/api/v1/health",
    handler: (_request, response) => {
      sendJson(response, 200, {
        data: {
          status: "ok",
          service: "wuhan-station-fm-server",
        },
      });
    },
  },
];

function matchRoutePath(routePath, pathname) {
  const routeSegments = routePath.split("/").filter(Boolean);
  const pathSegments = pathname.split("/").filter(Boolean);

  if (routeSegments.length !== pathSegments.length) {
    return null;
  }

  const params = {};

  for (let index = 0; index < routeSegments.length; index += 1) {
    const routeSegment = routeSegments[index];
    const pathSegment = pathSegments[index];

    if (routeSegment.startsWith(":")) {
      params[routeSegment.slice(1)] = decodeURIComponent(pathSegment);
      continue;
    }

    if (routeSegment !== pathSegment) {
      return null;
    }
  }

  return params;
}

export function createApp() {
  return http.createServer((request, response) => {
    if (request.method === "OPTIONS") {
      sendJson(response, 204, {});
      return;
    }

    const url = new URL(request.url ?? "/", "http://localhost");
    const matchedRoute = routes
      .map((item) => ({
        route: item,
        params: item.method === request.method ? matchRoutePath(item.path, url.pathname) : null,
      }))
      .find((item) => item.params !== null);

    if (!matchedRoute) {
      sendError(response, 404, "ROUTE_NOT_FOUND", `Cannot ${request.method} ${url.pathname}`);
      return;
    }

    matchedRoute.route.handler(request, response, url, matchedRoute.params);
  });
}
