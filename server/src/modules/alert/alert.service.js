import { alertsData } from "./alert.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

const alertStore = clone(alertsData);

export function listAlerts(query) {
  const level = query.get("level");
  const status = query.get("status");

  let items = clone(alertStore);

  if (level) {
    items = items.filter((item) => item.level === level);
  }

  if (status) {
    items = items.filter((item) => item.status === status);
  }

  return items;
}

export function getAlertById(alertId) {
  return clone(alertStore.find((item) => item.id === alertId) ?? null);
}

export function ackAlert(alertId) {
  const index = alertStore.findIndex((item) => item.id === alertId);

  if (index === -1) {
    return null;
  }

  alertStore[index] = {
    ...alertStore[index],
    status: "已确认",
  };

  return clone(alertStore[index]);
}
