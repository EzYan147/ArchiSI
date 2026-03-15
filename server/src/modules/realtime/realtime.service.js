import { listAlerts } from "../alert/alert.service.js";
import { getDevices } from "../device/device.service.js";
import { getLeases } from "../lease/lease.service.js";

export function getRealtimeBootstrap(stationId = "station_wuhan") {
  const alerts = listAlerts(new URLSearchParams()).slice(0, 5).map((item) => ({
    id: item.id,
    level: item.level,
    title: item.title,
    status: item.status,
  }));
  const deviceStatus = getDevices(new URLSearchParams()).slice(0, 6).map((item) => ({
    id: item.id,
    online: item.online,
    healthScore: item.healthScore,
  }));
  const workOrders = getLeases(new URLSearchParams()).slice(0, 4).map((item) => ({
    id: item.id,
    title: item.title,
    status: item.status,
  }));

  return {
    wsUrl: `ws://localhost:${process.env.PORT ?? 4000}/ws`,
    heartbeatInterval: 30000,
    channels: [`station:${stationId}:alerts`, `station:${stationId}:devices`, `station:${stationId}:work-orders`],
    snapshot: {
      alerts,
      deviceStatus,
      workOrders,
    },
  };
}
