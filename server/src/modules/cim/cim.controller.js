import { sendJson } from "../../common/http/sendJson.js";
import { getCimSnapshot } from "./cim.service.js";

export function getCimController(_request, response) {
  sendJson(response, 200, {
    data: getCimSnapshot(),
  });
}
