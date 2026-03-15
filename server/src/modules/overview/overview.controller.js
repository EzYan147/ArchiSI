import { sendJson } from "../../common/http/sendJson.js";
import { getOverviewSnapshot } from "./overview.service.js";

export function getOverviewController(_request, response) {
  sendJson(response, 200, {
    data: getOverviewSnapshot(),
  });
}
