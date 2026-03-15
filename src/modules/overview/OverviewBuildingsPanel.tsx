import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StatusPill } from "../../shared/ui/StatusPill";

type OverviewBuildingsPanelProps = {
  overview: OverviewSnapshot;
};

function getZoneTone(status: "stable" | "warning" | "attention") {
  if (status === "warning") return "warning";
  if (status === "attention") return "critical";
  return "success";
}

export function OverviewBuildingsPanel({ overview }: OverviewBuildingsPanelProps) {
  return (
    <Panel title="区域资产表现" eyebrow="Zones">
      <div className="building-grid">
        {overview.zones.map((zone) => (
          <article className="building-card" key={zone.id}>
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
              <span>可用率 {zone.availabilityRate}%</span>
              <span>能耗 {zone.energyUse} kWh</span>
            </div>
            <ProgressBar value={zone.availabilityRate} />
            <p className="muted">{zone.highlight}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
