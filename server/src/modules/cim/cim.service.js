import { cimData } from "./cim.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getCimSnapshot() {
  return clone(cimData);
}
