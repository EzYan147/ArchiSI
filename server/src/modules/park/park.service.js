import { overviewData } from "../overview/overview.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getParkSummary() {
  return clone(overviewData.station);
}

export function getDeliveryProgress() {
  return clone(overviewData.maintenancePrograms);
}
