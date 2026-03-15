import { RouterProvider } from "react-router-dom";
import { appRouter } from "../router/routes";
import { RealtimeProvider } from "./RealtimeProvider";
import { SessionProvider } from "./SessionProvider";

export function AppProviders() {
  return (
    <SessionProvider>
      <RealtimeProvider>
        <RouterProvider router={appRouter} />
      </RealtimeProvider>
    </SessionProvider>
  );
}
