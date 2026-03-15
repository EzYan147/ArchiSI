import { sendJson } from "../../common/http/sendJson.js";
import { getDocuments, getDrawings } from "./document.service.js";

export function getDocumentsController(_request, response, url) {
  const items = getDocuments(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getDrawingsController(_request, response, url) {
  const items = getDrawings(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}
