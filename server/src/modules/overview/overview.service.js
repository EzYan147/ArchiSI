import { overviewData } from "./overview.data.js";

export function getOverviewSnapshot() {
  return JSON.parse(JSON.stringify(overviewData));
}
