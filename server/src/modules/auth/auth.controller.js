import { sendJson } from "../../common/http/sendJson.js";
import { getSession } from "./auth.service.js";

export function getSessionController(_request, response) {
  sendJson(response, 200, {
    data: getSession(),
  });
}
