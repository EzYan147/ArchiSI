import { sendJson } from "../../common/http/sendJson.js";
import { getLeads, getLeases } from "./lease.service.js";

export function getLeasesController(_request, response, url) {
  const items = getLeases(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getLeadsController(_request, response, url) {
  const items = getLeads(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}
