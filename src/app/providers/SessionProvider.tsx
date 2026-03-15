import { createContext, useContext, type ReactNode } from "react";
import { authService } from "../../services/auth/auth.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import type { AuthSession } from "../../shared/types/smart-park";

type SessionState = {
  data: AuthSession | null;
  loading: boolean;
  error: Error | null;
};

const SessionContext = createContext<SessionState | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const session = useAsyncData(authService.getSession);

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const context = useContext(SessionContext);

  if (!context) {
    throw new Error("useSession must be used within SessionProvider");
  }

  return context;
}
