import { overviewData } from "../overview/overview.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function listBuildings(query) {
  const level = query.get("level");

  let items = clone(overviewData.zones);

  if (level) {
    items = items.filter((item) => item.level === level);
  }

  return items;
}

export function getBuildingById(zoneId) {
  return listBuildings(new URLSearchParams()).find((item) => item.id === zoneId) ?? null;
}
