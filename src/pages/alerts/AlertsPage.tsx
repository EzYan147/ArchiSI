import { useEffect, useState } from "react";
import { useSession } from "../../app/providers/SessionProvider";
import { alertService } from "../../services/alert/alert.service";
import { alertWorkbenchService, buildAlertWorkbench } from "../../services/alert/alertWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";
import type { AlertWorkbenchSnapshot } from "../../shared/types/smart-park";

type AlertFilter = "all" | "critical" | "warning" | "info";

function getAlertTone(level: "critical" | "warning" | "info") {
  if (level === "critical") return "critical";
  if (level === "warning") return "warning";
  return "info";
}

function isAcknowledged(status: string) {
  return status.includes("已确认") || status.includes("已恢复") || status.toLowerCase().includes("ack");
}

export function AlertsPage() {
  const session = useSession();
  const workbench = useAsyncData(alertWorkbenchService.getAlertWorkbench);
  const [snapshot, setSnapshot] = useState<AlertWorkbenchSnapshot | null>(null);
  const [filter, setFilter] = useState<AlertFilter>("all");
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!workbench.data) return;
    setSnapshot(workbench.data);
    setActionMessage(null);
    setActionError(null);
  }, [workbench.data]);

  if (workbench.error) {
    return <StateNotice title="设备告警工作台加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !snapshot) {
    return <StateNotice title="正在加载设备告警工作台" message="正在整理设备事件统计、分组列表和焦点事件。" />;
  }

  const canAckAlert = session.data?.permissions.includes("alert.ack") ?? false;
  const filteredAlerts = filter === "all" ? snapshot.alerts : snapshot.alerts.filter((item) => item.level === filter);
  const selectedAlert =
    filteredAlerts.find((item) => item.id === selectedAlertId) ?? snapshot.highlightedAlert ?? filteredAlerts[0] ?? null;
  const acked = selectedAlert ? isAcknowledged(selectedAlert.status) : false;

  async function handleAckAlert() {
    if (!selectedAlert || !snapshot || !canAckAlert || acked) return;

    setIsSubmitting(true);
    setActionMessage(null);
    setActionError(null);

    try {
      const updatedAlert = await alertService.ackAlert(selectedAlert.id);
      const nextAlerts = snapshot.alerts.map((item) => (item.id === updatedAlert.id ? updatedAlert : item));
      setSnapshot(buildAlertWorkbench(nextAlerts));
      setSelectedAlertId(updatedAlert.id);
      setActionMessage(`告警 ${updatedAlert.id} 已确认。`);
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "告警确认失败");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        <KpiCard label="告警总量" value={`${snapshot.stats.total}`} hint="当前纳入站房运维工作台的全部设备事件。" tone="accent" />
        <KpiCard label="Critical" value={`${snapshot.stats.critical}`} hint={`处理中 ${snapshot.stats.processing} 条`} tone="warning" />
        <KpiCard label="待确认" value={`${snapshot.stats.open}`} hint="等待派单或人工确认。" />
        <KpiCard label="已恢复" value={`${snapshot.stats.resolved}`} hint="已确认或已恢复的事件。" />
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="设备事件列表" eyebrow="Alert Workbench">
          <div className="chip-wrap">
            {(["all", "critical", "warning", "info"] as AlertFilter[]).map((item) => (
              <button
                className={`chip-button ${filter === item ? "chip-button--active" : ""}`}
                key={item}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item === "all" ? "全部" : item.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="stack stack--spacious">
            {filteredAlerts.map((alert) => (
              <button
                className={`alert-workbench-row ${selectedAlert?.id === alert.id ? "alert-workbench-row--active" : ""}`}
                key={alert.id}
                onClick={() => setSelectedAlertId(alert.id)}
                type="button"
              >
                <div className="alert-row__head">
                  <StatusPill tone={getAlertTone(alert.level)}>{alert.level.toUpperCase()}</StatusPill>
                  <span className="muted">{alert.time}</span>
                </div>
                <strong>{alert.title}</strong>
                <p className="muted">
                  {alert.source} / {alert.zone} / {alert.status}
                </p>
              </button>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="焦点事件" eyebrow="Focus Alert" action={selectedAlert ? <StatusPill tone={getAlertTone(selectedAlert.level)}>{selectedAlert.level}</StatusPill> : null}>
            {selectedAlert ? (
              <div className="stack">
                <div className="focus-card">
                  <strong>{selectedAlert.title}</strong>
                  <p className="muted">
                    来源 {selectedAlert.source} / 区域 {selectedAlert.zone} / 时间 {selectedAlert.time}
                  </p>
                  <p>{selectedAlert.status}</p>
                </div>
                <div className="property-row">
                  <span className="muted">建议动作</span>
                  <strong>优先核查现场状态、设备履历和最近一次巡检记录。</strong>
                </div>
                <div className="property-row">
                  <span className="muted">建议联动</span>
                  <strong>告警 / 工单 / BIM / 移动巡检</strong>
                </div>
                <div className="metric-inline">
                  <button className="quick-action" disabled={!canAckAlert || isSubmitting || acked} onClick={handleAckAlert} type="button">
                    {!canAckAlert ? "无确认权限" : acked ? "已确认" : isSubmitting ? "确认中..." : "确认告警"}
                  </button>
                  {actionMessage ? <span className="muted">{actionMessage}</span> : null}
                  {actionError ? <span className="muted">{actionError}</span> : null}
                </div>
              </div>
            ) : (
              <p className="muted">当前筛选条件下暂无事件。</p>
            )}
          </Panel>

          <Panel title="响应建议" eyebrow="Suggestions">
            <div className="stack">
              {snapshot.responseSuggestions.map((item) => (
                <article className="signal-card" key={item}>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
