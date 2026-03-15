import { useState } from "react";
import { buildingWorkbenchService } from "../../services/building/buildingWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

function getZoneTone(status: "stable" | "warning" | "attention") {
  if (status === "warning") return "warning";
  if (status === "attention") return "critical";
  return "success";
}

export function BuildingsPage() {
  const workbench = useAsyncData(buildingWorkbenchService.getBuildingWorkbench);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);

  if (workbench.error) {
    return <StateNotice title="区域资产页加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载区域资产页" message="正在准备区域摘要、设备覆盖和能耗排序。" />;
  }

  const snapshot = workbench.data;
  const selectedZone = snapshot.zones.find((item) => item.id === selectedZoneId) ?? snapshot.selectedZone;
  const totalIssueArea = snapshot.zones.reduce((sum, item) => sum + item.issueArea, 0);
  const averageAvailability = Math.round(
    snapshot.zones.reduce((sum, item) => sum + item.availabilityRate, 0) / Math.max(snapshot.zones.length, 1),
  );

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        <KpiCard label="区域数量" value={`${snapshot.zones.length}`} hint="当前纳入站房资产总览的功能区样本。" />
        <KpiCard label="平均可用率" value={`${averageAvailability}%`} hint="适合作为区域运行基础指标。" tone="accent" />
        <KpiCard label="问题影响面积" value={`${totalIssueArea} 平方米`} hint="可用于衡量当前维保压力和资源分配。" />
        <KpiCard label="能耗最高区域" value={snapshot.energyByZone[0]?.label ?? "-"} hint="建议与设备和工单联动观察。" tone="warning" />
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="区域清单" eyebrow="Zones">
          <div className="stack">
            {snapshot.zones.map((zone) => (
              <button
                className={`building-list-row ${selectedZone?.id === zone.id ? "building-list-row--active" : ""}`}
                key={zone.id}
                onClick={() => setSelectedZoneId(zone.id)}
                type="button"
              >
                <div className="building-card__head">
                  <div>
                    <strong>{zone.name}</strong>
                    <p className="muted">
                      {zone.level} / 影响面积 {zone.issueArea} 平方米
                    </p>
                  </div>
                  <StatusPill tone={getZoneTone(zone.status)}>{zone.status}</StatusPill>
                </div>
                <div className="metric-inline">
                  <span>
                    设备 {zone.onlineDeviceCount}/{zone.deviceCount}
                  </span>
                  <span>摄像头 {zone.cameraCount}</span>
                  <span>能耗排名 #{zone.energyRank}</span>
                </div>
                <ProgressBar value={zone.availabilityRate} />
              </button>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="区域焦点" eyebrow="Selected">
            {selectedZone ? (
              <div className="stack">
                <div className="focus-card">
                  <strong>{selectedZone.name}</strong>
                  <p className="muted">
                    {selectedZone.level} / 可用率 {selectedZone.availabilityRate}% / 能耗 {selectedZone.energyUse} kWh
                  </p>
                  <p>{selectedZone.summary}</p>
                </div>
                <div className="property-row">
                  <span className="muted">设备覆盖</span>
                  <strong>
                    {selectedZone.onlineDeviceCount}/{selectedZone.deviceCount} 在线
                  </strong>
                </div>
                <div className="property-row">
                  <span className="muted">建议层级</span>
                  <strong>{selectedZone.suggestedLevels.join(" / ")}</strong>
                </div>
              </div>
            ) : (
              <p className="muted">当前暂无区域数据。</p>
            )}
          </Panel>

          <Panel title="区域能耗排序" eyebrow="Energy Rank">
            <BarChart items={snapshot.energyByZone} suffix=" kWh" />
          </Panel>
        </div>
      </div>
    </div>
  );
}
