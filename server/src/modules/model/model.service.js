import { ifcData, modelsData, sceneData } from "./model.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getModels(query) {
  const type = query.get("type");
  const zoneId = query.get("zoneId");

  let models = clone(modelsData);

  if (type) {
    models = models.filter((item) => item.type === type);
  }

  if (zoneId) {
    models = models.filter((item) => item.zoneId === zoneId);
  }

  return models;
}

export function getModelById(modelId) {
  return clone(modelsData.find((item) => item.id === modelId) ?? null);
}

export function getModelFloors(modelId) {
  return clone(modelsData.find((item) => item.id === modelId)?.floors ?? []);
}

export function getSceneSnapshot() {
  return clone(sceneData);
}

export function getIfcSnapshot() {
  return clone(ifcData);
}
