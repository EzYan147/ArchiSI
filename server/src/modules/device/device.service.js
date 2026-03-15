import { camerasData, devicesData } from "./device.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getDevices(query) {
  const zoneId = query.get("zoneId");
  const online = query.get("online");

  let items = clone(devicesData);

  if (zoneId) {
    items = items.filter((item) => item.zoneId === zoneId);
  }

  if (online === "true" || online === "false") {
    items = items.filter((item) => String(item.online) === online);
  }

  return items;
}

export function getCameras(query) {
  const zoneId = query.get("zoneId");

  let items = clone(camerasData);

  if (zoneId) {
    items = items.filter((item) => item.zoneId === zoneId);
  }

  return items;
}
