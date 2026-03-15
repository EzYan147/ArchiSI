import type { AlertItem } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const alertHttpAdapter = {
  getAlerts() {
    return httpClient.get<AlertItem[]>("/alerts");
  },
  ackAlert(alertId: string) {
    return httpClient.post<AlertItem>(`/alerts/${alertId}/ack`);
  },
};
