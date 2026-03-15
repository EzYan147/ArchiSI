import { authHttpAdapter } from "../../adapters/http/auth.http";
import { authMockAdapter } from "../../adapters/mock/auth.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type AuthAdapter = typeof authMockAdapter;

const adapter: AuthAdapter = resolveAdapter(authMockAdapter, authHttpAdapter, "AUTH");

export const authService = {
  getSession() {
    return adapter.getSession();
  },
};
