import type { AuthSession } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const authHttpAdapter = {
  getSession() {
    return httpClient.get<AuthSession>("/me");
  },
};
