import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { Panel } from "../../shared/ui/Panel";
import { StatusPill } from "../../shared/ui/StatusPill";

type OverviewAlertsPanelProps = {
  overview: OverviewSnapshot;
};

function getAlertTone(level: "critical" | "warning" | "info") {
  if (level === "critical") return "critical";
  if (level === "warning") return "warning";
  return "info";
}

export function OverviewAlertsPanel({ overview }: OverviewAlertsPanelProps) {
  return (
    <Panel title="告警视图" eyebrow="Alert Feed" action={<StatusPill tone="warning">共 {overview.recentAlerts.length} 条</StatusPill>}>
      <div className="alert-stats">
        <div className="alert-stat">
          <span>Critical</span>
          <strong>{overview.alertStats.critical}</strong>
        </div>
        <div className="alert-stat">
          <span>Warning</span>
          <strong>{overview.alertStats.warning}</strong>
        </div>
        <div className="alert-stat">
          <span>Info</span>
          <strong>{overview.alertStats.info}</strong>
        </div>
      </div>

      <div className="stack">
        {overview.recentAlerts.map((alert) => (
          <div className="alert-row" key={alert.id}>
            <div className="alert-row__head">
              <StatusPill tone={getAlertTone(alert.level)}>{alert.level.toUpperCase()}</StatusPill>
              <span className="muted">{alert.time}</span>
            </div>
            <strong>{alert.title}</strong>
            <p className="muted">
              {alert.source} / {alert.zone} / {alert.status}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
