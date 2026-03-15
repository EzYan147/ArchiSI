import { Link, Outlet, useLocation } from "react-router-dom";
import { parkService } from "../../services/park/park.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";
import { appModules } from "../config/modules";
import { useRealtime } from "../providers/RealtimeProvider";
import { useSession } from "../providers/SessionProvider";

function getModuleFromPath(pathname: string) {
  return appModules.find((item) => item.path === pathname) ?? appModules[0];
}

function isAcknowledged(status: string) {
  return status.includes("已确认") || status.includes("已恢复") || status.toLowerCase().includes("ack");
}

export function AppShell() {
  const location = useLocation();
  const activeModule = getModuleFromPath(location.pathname);
  const session = useSession();
  const realtime = useRealtime();
  const station = useAsyncData(parkService.getParkSummary);

  if (session.error) {
    return (
      <div className="shell-state">
        <StateNotice title="会话加载失败" message={session.error.message} tone="error" />
      </div>
    );
  }

  if (session.loading || !session.data) {
    return (
      <div className="shell-state">
        <StateNotice title="正在初始化工作台" message="正在读取当前用户、站房权限与会话上下文。" />
      </div>
    );
  }

  if (station.error) {
    return (
      <div className="shell-state">
        <StateNotice title="站房摘要加载失败" message={station.error.message} tone="error" />
      </div>
    );
  }

  if (station.loading || !station.data) {
    return (
      <div className="shell-state">
        <StateNotice title="正在加载站房摘要" message="正在读取站房总览、导航结构和工作台入口。" />
      </div>
    );
  }

  const realtimeTone = realtime.error ? "warning" : realtime.loading ? "info" : "success";
  const realtimeLabel = realtime.error
    ? "实时降级"
    : realtime.loading
      ? "实时预热"
      : `${realtime.data?.channels.length ?? 0} 个频道`;
  const liveAlertCount =
    realtime.data?.snapshot.alerts.filter((item) => !isAcknowledged(item.status)).length ?? station.data.activeAlerts;
  const offlineDeviceCount = realtime.data?.snapshot.deviceStatus.filter((item) => !item.online).length ?? 0;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">WH</div>
          <div className="brand-copy">
            <div className="eyebrow">Wuhan Station FM</div>
            <h1 className="brand-title">{session.data.currentStation.name || station.data.name}</h1>
            <p className="muted">{session.data.currentStation.scope}</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary">
          {appModules.map((module) => {
            const active = module.path === location.pathname;
            return (
              <Link className={`nav-item ${active ? "nav-item--active" : ""}`} key={module.key} to={module.path}>
                <span className="nav-item__label">{module.label}</span>
                <span className="nav-item__meta">{module.shortLabel}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-user">
          <div className="eyebrow">Operator</div>
          <strong>{session.data.user.name}</strong>
          <p className="muted">
            {session.data.user.title} / {session.data.roles.join(" / ")}
          </p>
          <div className="sidebar-meta-grid">
            <StatusPill tone="info">{session.data.permissions.length} 项权限</StatusPill>
            <StatusPill tone={realtimeTone}>{realtimeLabel}</StatusPill>
          </div>
        </div>

        <div className="sidebar-summary">
          <div className="eyebrow">站房摘要</div>
          <div className="sidebar-summary__row">
            <span>今日新增工单</span>
            <strong>{station.data.todayWorkOrders.toLocaleString()}</strong>
          </div>
          <div className="sidebar-summary__row">
            <span>在岗人数</span>
            <strong>{station.data.onDutyStaff.toLocaleString()}</strong>
          </div>
          <div className="sidebar-summary__row">
            <span>活动告警</span>
            <strong>{liveAlertCount}</strong>
          </div>
          <div className="sidebar-summary__row">
            <span>离线设备</span>
            <strong>{offlineDeviceCount}</strong>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="workspace-header">
          <div className="workspace-header__stack">
            <div className="eyebrow">当前模块</div>
            <h2 className="workspace-title">{activeModule.label}</h2>
            <p className="workspace-description">{activeModule.description}</p>
          </div>
          <div className="workspace-header__meta">
            <StatusPill tone="info">{station.data.location}</StatusPill>
            <StatusPill tone="success">{station.data.weather}</StatusPill>
            <StatusPill tone={realtimeTone}>{realtimeLabel}</StatusPill>
          </div>
          <div className="workspace-header__aux">
            <strong>{session.data.user.name}</strong>
            <p className="muted">{session.data.user.email}</p>
          </div>
        </header>

        <main className="workspace-main">
          <Outlet />
        </main>

        <nav className="bottom-nav" aria-label="Bottom">
          {appModules.map((module) => {
            const active = module.path === location.pathname;
            return (
              <Link className={`bottom-nav__item ${active ? "bottom-nav__item--active" : ""}`} key={module.key} to={module.path}>
                <span>{module.shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
