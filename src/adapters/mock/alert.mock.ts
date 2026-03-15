import type { AlertItem } from "../../shared/types/smart-park";
import { smartParkMockData } from "./smartParkMockData";

function cloneAlert(alert: AlertItem) {
  return { ...alert };
}

let alertStore = smartParkMockData.alerts.map(cloneAlert);

export const alertMockAdapter = {
  async getAlerts() {
    return alertStore.map(cloneAlert);
  },
  async ackAlert(alertId: string) {
    const index = alertStore.findIndex((item) => item.id === alertId);

    if (index === -1) {
      throw new Error(`Alert ${alertId} not found`);
    }

    alertStore[index] = {
      ...alertStore[index],
      status: "已确认",
    };

    return cloneAlert(alertStore[index]);
  },
};
