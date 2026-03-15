import { sendError, sendJson } from "../../common/http/sendJson.js";
import { getIfcSnapshot, getModelById, getModelFloors, getModels, getSceneSnapshot } from "./model.service.js";

export function getModelsController(_request, response, url) {
  const items = getModels(url.searchParams);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getModelDetailController(_request, response, _url, params) {
  const model = getModelById(params.modelId);

  if (!model) {
    sendError(response, 404, "MODEL_NOT_FOUND", `Model ${params.modelId} not found`);
    return;
  }

  sendJson(response, 200, {
    data: model,
  });
}

export function getModelFloorsController(_request, response, _url, params) {
  const model = getModelById(params.modelId);

  if (!model) {
    sendError(response, 404, "MODEL_NOT_FOUND", `Model ${params.modelId} not found`);
    return;
  }

  const items = getModelFloors(params.modelId);

  sendJson(response, 200, {
    items,
    page: 1,
    pageSize: items.length,
    total: items.length,
  });
}

export function getSceneController(_request, response) {
  sendJson(response, 200, {
    data: getSceneSnapshot(),
  });
}

export function getIfcController(_request, response) {
  sendJson(response, 200, {
    data: getIfcSnapshot(),
  });
}
