import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "../layout/AppShell";
import { AlertsPage } from "../../pages/alerts/AlertsPage";
import { BuildingsPage } from "../../pages/buildings/BuildingsPage";
import { DashboardPage } from "../../pages/dashboard/DashboardPage";
import { Scene3DPage } from "../../pages/scene3d/Scene3DPage";
import { DrawingsPage } from "../../pages/drawings/DrawingsPage";
import { DocumentsPage } from "../../pages/documents/DocumentsPage";
import { IfcPage } from "../../pages/ifc/IfcPage";
import { MonitorPage } from "../../pages/monitor/MonitorPage";
import { LeasePage } from "../../pages/lease/LeasePage";
import { EnergyPage } from "../../pages/energy/EnergyPage";
import { MiniAppPage } from "../../pages/miniapp/MiniAppPage";
import { CimPage } from "../../pages/cim/CimPage";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "alerts", element: <AlertsPage /> },
      { path: "zones", element: <BuildingsPage /> },
      { path: "scene-3d", element: <Scene3DPage /> },
      { path: "drawings", element: <DrawingsPage /> },
      { path: "documents", element: <DocumentsPage /> },
      { path: "ifc", element: <IfcPage /> },
      { path: "monitor", element: <MonitorPage /> },
      { path: "work-orders", element: <LeasePage /> },
      { path: "energy", element: <EnergyPage /> },
      { path: "mobile-inspection", element: <MiniAppPage /> },
      { path: "cim", element: <CimPage /> },
    ],
  },
]);
