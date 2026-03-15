import { sendJson } from "../../common/http/sendJson.js";
import { getEnergyOverview } from "./energy.service.js";

export function getEnergyOverviewController(_request, response) {
  sendJson(response, 200, {
    data: getEnergyOverview(),
  });
}
