import { OverviewAlertsPanel } from "../../modules/overview/OverviewAlertsPanel";
import { OverviewBuildingsPanel } from "../../modules/overview/OverviewBuildingsPanel";
import { OverviewDeliveryPanel } from "../../modules/overview/OverviewDeliveryPanel";
import { OverviewHero } from "../../modules/overview/OverviewHero";
import { OverviewOpsPanel } from "../../modules/overview/OverviewOpsPanel";
import { overviewService } from "../../services/overview/overview.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function DashboardPage() {
  const overview = useAsyncData(overviewService.getOverviewSnapshot);

  if (overview.error) {
    return <StateNotice title="站房总览加载失败" message={overview.error.message} tone="error" />;
  }

  if (overview.loading || !overview.data) {
    return <StateNotice title="正在加载站房总览" message="正在聚合站房摘要、告警、区域资产与能耗数据。" />;
  }

  const snapshot = overview.data;

  return (
    <div className="page-grid">
      <OverviewHero overview={snapshot} />

      <div className="kpi-grid">
        {snapshot.metrics.map((metric) => (
          <KpiCard key={metric.label} label={metric.label} value={metric.value} hint={metric.hint} tone={metric.tone} />
        ))}
      </div>

      <div className="two-column-grid two-column-grid--top-heavy">
        <OverviewOpsPanel overview={snapshot} />
        <OverviewAlertsPanel overview={snapshot} />
      </div>

      <OverviewDeliveryPanel overview={snapshot} />

      <div className="two-column-grid two-column-grid--wide">
        <OverviewBuildingsPanel overview={snapshot} />

        <div className="stack">
          <Panel title="区域能耗 Top" eyebrow="Energy">
            <BarChart items={snapshot.energy.byZone} suffix=" kWh" />
          </Panel>

          <Panel title="系统结构" eyebrow="Systems" action={<StatusPill tone="info">{snapshot.energy.summary.peakHour}</StatusPill>}>
            <BarChart items={snapshot.energy.bySystem} suffix="%" />
          </Panel>
        </div>
      </div>
    </div>
  );
}
