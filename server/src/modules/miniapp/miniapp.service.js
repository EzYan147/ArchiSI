import { miniAppOverviewData } from "./miniapp.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getMiniAppOverview() {
  return clone(miniAppOverviewData);
}
