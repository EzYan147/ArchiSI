import { sendJson } from "../../common/http/sendJson.js";
import { getMiniAppOverview } from "./miniapp.service.js";

export function getMiniAppOverviewController(_request, response) {
  sendJson(response, 200, {
    data: getMiniAppOverview(),
  });
}
