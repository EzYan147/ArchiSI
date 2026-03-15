import { sendJson } from "../../common/http/sendJson.js";
import { getCameras, getDevices } from "./device.service.js";

export function getDevicesController(_request, response, url) {
  const items = getDevices(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getCamerasController(_request, response, url) {
  const items = getCameras(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}
