import { sendJson } from "../../common/http/sendJson.js";
import { getRealtimeBootstrap } from "./realtime.service.js";

export function getRealtimeBootstrapController(_request, response, url) {
  const stationId = url.searchParams.get("stationId") ?? "station_wuhan";

  sendJson(response, 200, {
    data: getRealtimeBootstrap(stationId),
  });
}
