import { sendError, sendJson } from "../../common/http/sendJson.js";
import { ackAlert, getAlertById, listAlerts } from "./alert.service.js";

export function getAlertsController(_request, response, url) {
  const items = listAlerts(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function ackAlertController(_request, response, _url, params) {
  const alert = getAlertById(params.alertId);

  if (!alert) {
    sendError(response, 404, "ALERT_NOT_FOUND", `Alert ${params.alertId} not found`);
    return;
  }

  sendJson(response, 200, {
    data: ackAlert(params.alertId),
  });
}
