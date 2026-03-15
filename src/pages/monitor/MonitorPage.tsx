import { monitorWorkbenchService } from "../../services/device/monitorWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

function getAlertTone(level: "critical" | "warning" | "info" | null) {
  if (level === "critical") return "critical";
  if (level === "warning") return "warning";
  if (level === "info") return "info";
  return "neutral";
}

export function MonitorPage() {
  const workbench = useAsyncData(monitorWorkbenchService.getMonitorWorkbench);

  if (workbench.error) {
    return <StateNotice title="监控联动模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载监控联动模块" message="正在准备重点视频、设备健康、区域风险和处置建议。" />;
  }

  const snapshot = workbench.data;

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        {snapshot.summary.map((item) => (
          <KpiCard key={item.label} label={item.label} value={item.value} hint={item.hint} tone={item.tone} />
        ))}
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="重点视频矩阵" eyebrow="Camera Matrix" action={<StatusPill tone="info">{snapshot.priorityCameras.length} 个关注点位</StatusPill>}>
          <div className="camera-grid">
            {snapshot.priorityCameras.map((camera) => (
              <article className="camera-card" key={camera.id}>
                <div className={`camera-card__screen camera-card__screen--${camera.tone}`}>
                  <span className="camera-card__badge">{camera.streamStatus}</span>
                </div>
                <div className="camera-card__meta">
                  <div className="list-card__header">
                    <strong>{camera.area}</strong>
                    <StatusPill tone={camera.tone}>风险 {camera.riskLevel}</StatusPill>
                  </div>
                  <p className="muted">
                    {camera.zoneName} / {camera.zoneLevel} / 最近抓拍 {camera.lastCapture}
                  </p>
                  <p>{camera.suggestedAction}</p>
                </div>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="区域风险视图" eyebrow="Zone Signals">
          <div className="stack">
            {snapshot.zoneSignals.map((zone) => (
              <article className="focus-card" key={zone.id}>
                <div className="list-card__header">
                  <div>
                    <strong>{zone.name}</strong>
                    <p className="muted">
                      {zone.zoneCode} / {zone.level}
                    </p>
                  </div>
                  <StatusPill tone={getAlertTone(zone.alertLevel)}>{zone.alertLevel ? `${zone.alertLevel} alert` : "steady"}</StatusPill>
                </div>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">设备在线</span>
                    <strong>
                      {zone.onlineDevices}/{zone.totalDevices}
                    </strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">视频可用</span>
                    <strong>
                      {zone.onlineCameras}/{zone.totalCameras}
                    </strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">关联告警</span>
                    <strong>{zone.alertCount}</strong>
                  </article>
                </div>
                <p>{zone.watchSummary}</p>
              </article>
            ))}
          </div>
        </Panel>
      </div>

      <div className="two-column-grid">
        <Panel title="设备健康焦点" eyebrow="Device Focus" action={<StatusPill tone="warning">按离线与健康分排序</StatusPill>}>
          <div className="stack">
            {snapshot.deviceFocusList.map((device) => (
              <article className="metric-row" key={device.id}>
                <div className="metric-row__title">
                  <div>
                    <strong>{device.type}</strong>
                    <p className="muted">
                      {device.zoneName} / 最近心跳 {device.lastSeen}
                    </p>
                  </div>
                  <StatusPill tone={device.tone}>{device.online ? "在线" : "离线"}</StatusPill>
                </div>
                <ProgressBar value={device.healthScore} />
                <p>{device.suggestedAction}</p>
              </article>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="码流分布" eyebrow="Stream Status">
            <BarChart items={snapshot.streamBuckets} suffix=" 路" />
          </Panel>

          <Panel title="处置建议" eyebrow="Playbook">
            <div className="stack">
              {snapshot.responsePlaybook.map((item) => (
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
