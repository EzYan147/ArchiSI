import { leadsData, leasesData } from "./lease.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getLeases(query) {
  const status = query.get("status");
  const zoneId = query.get("zoneId");

  let items = clone(leasesData);

  if (status) {
    items = items.filter((item) => item.status === status);
  }

  if (zoneId) {
    items = items.filter((item) => item.zoneId === zoneId);
  }

  return items;
}

export function getLeads(query) {
  const recommendedZoneId = query.get("recommendedZoneId");

  let items = clone(leadsData);

  if (recommendedZoneId) {
    items = items.filter((item) => item.recommendedZoneId === recommendedZoneId);
  }

  return items;
}
