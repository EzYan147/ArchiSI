import { authSessionData } from "./auth.data.js";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getSession() {
  return clone(authSessionData);
}
