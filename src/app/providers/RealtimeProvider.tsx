import { createContext, useContext, type ReactNode } from "react";
import { realtimeService } from "../../services/realtime/realtime.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import type { RealtimeBootstrap } from "../../shared/types/smart-park";
import { useSession } from "./SessionProvider";

type RealtimeState = {
  data: RealtimeBootstrap | null;
  loading: boolean;
  error: Error | null;
  stationId: string | null;
};

const RealtimeContext = createContext<RealtimeState | null>(null);

export function RealtimeProvider({ children }: { children: ReactNode }) {
  const session = useSession();
  const stationId = session.data?.currentStation.id ?? null;
  const realtime = useAsyncData(
    () => (stationId ? realtimeService.getRealtimeBootstrap(stationId) : Promise.resolve<RealtimeBootstrap | null>(null)),
    [stationId],
  );

  return <RealtimeContext.Provider value={{ ...realtime, stationId }}>{children}</RealtimeContext.Provider>;
}

export function useRealtime() {
  const context = useContext(RealtimeContext);

  if (!context) {
    throw new Error("useRealtime must be used within RealtimeProvider");
  }

  return context;
}
