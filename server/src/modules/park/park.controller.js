import { sendJson } from "../../common/http/sendJson.js";
import { getDeliveryProgress, getParkSummary } from "./park.service.js";

export function getParkSummaryController(_request, response) {
  sendJson(response, 200, {
    data: getParkSummary(),
  });
}

export function getDeliveryProgressController(_request, response) {
  sendJson(response, 200, {
    data: getDeliveryProgress(),
  });
}
