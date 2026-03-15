import type { RealtimeBootstrap } from "../../shared/types/smart-park";
import { smartParkMockData } from "./smartParkMockData";

export const realtimeMockAdapter = {
  async getRealtimeBootstrap(stationId: string): Promise<RealtimeBootstrap> {
    return {
      wsUrl: "ws://localhost:4000/ws",
      heartbeatInterval: 30000,
      channels: [`station:${stationId}:alerts`, `station:${stationId}:devices`, `station:${stationId}:work-orders`],
      snapshot: {
        alerts: smartParkMockData.alerts.slice(0, 5).map((item) => ({
          id: item.id,
          level: item.level,
          title: item.title,
          status: item.status,
        })),
        deviceStatus: smartParkMockData.devices.slice(0, 6).map((item) => ({
          id: item.id,
          online: item.online,
          healthScore: item.healthScore,
        })),
        workOrders: smartParkMockData.workOrders.slice(0, 4).map((item) => ({
          id: item.id,
          title: item.title,
          status: item.status,
        })),
      },
    };
  },
};
