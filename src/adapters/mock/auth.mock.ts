import type { AuthSession } from "../../shared/types/smart-park";

const mockSession: AuthSession = {
  token: "mock-token-wuhan-station",
  expiresAt: "2026-03-15T20:00:00+08:00",
  user: {
    id: "user_station_demo",
    name: "李工",
    email: "demo@archsi.local",
    title: "站房物业经理",
  },
  roles: ["station_property_manager", "facility_supervisor"],
  permissions: [
    "overview.read",
    "zone.read",
    "document.read",
    "model.read",
    "device.read",
    "workorder.read",
    "workorder.dispatch",
    "energy.read",
    "mobileinspection.read",
    "cim.read",
    "alert.read",
    "alert.ack",
    "realtime.read",
  ],
  currentStation: {
    id: "station_wuhan",
    name: "武汉站站房",
    scope: "station:station_wuhan",
  },
};

export const authMockAdapter = {
  async getSession() {
    return { ...mockSession };
  },
};
