import { sendError, sendJson } from "../../common/http/sendJson.js";
import { getBuildingById, listBuildings } from "./building.service.js";

export function getBuildingsController(_request, response, url) {
  const items = listBuildings(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getBuildingDetailController(_request, response, _url, params) {
  const zone = getBuildingById(params.zoneId);

  if (!zone) {
    sendError(response, 404, "ZONE_NOT_FOUND", `Zone ${params.zoneId} not found`);
    return;
  }

  sendJson(response, 200, {
    data: zone,
  });
}
