import { alertHttpAdapter } from "../../adapters/http/alert.http";
import { alertMockAdapter } from "../../adapters/mock/alert.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type AlertAdapter = typeof alertMockAdapter;

const adapter: AlertAdapter = resolveAdapter(alertMockAdapter, alertHttpAdapter, "ALERT");

export const alertService = {
  getAlerts() {
    return adapter.getAlerts();
  },
  ackAlert(alertId: string) {
    return adapter.ackAlert(alertId);
  },
};
