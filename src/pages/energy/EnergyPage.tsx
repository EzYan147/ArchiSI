import { energyWorkbenchService } from "../../services/energy/energyWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function EnergyPage() {
  const workbench = useAsyncData(energyWorkbenchService.getEnergyWorkbench);

  if (workbench.error) {
    return <StateNotice title="能耗模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载能耗模块" message="正在准备总量、趋势、区域对比和节能动作。" />;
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
        <Panel title="负荷趋势" eyebrow="Trend">
          <div className="stack">
            <BarChart items={snapshot.trend} suffix=" kWh" />

            <div className="ops-grid">
              {snapshot.trendInsights.map((item) => (
                <article className="signal-card" key={item.label}>
                  <span className="muted">{item.label}</span>
                  <strong>{item.value}</strong>
                  <p className="muted">{item.hint}</p>
                </article>
              ))}
            </div>
          </div>
        </Panel>

        <div className="stack">
          <Panel title="目标占用" eyebrow="Target Progress">
            <div className="focus-card">
              <strong>{snapshot.targetProgress}%</strong>
              <p className="muted">
                {snapshot.targetGap >= 0
                  ? `当前距离目标线还有 ${snapshot.targetGap} kWh 余量`
                  : `当前已超出目标线 ${Math.abs(snapshot.targetGap)} kWh`}
              </p>
              <ProgressBar value={Math.min(snapshot.targetProgress, 100)} />
            </div>
          </Panel>

          <Panel title="焦点区域" eyebrow="Zone Focus" action={snapshot.focusedZone ? <StatusPill tone={snapshot.focusedZone.tone}>Rank {snapshot.focusedZone.rank}</StatusPill> : null}>
            {snapshot.focusedZone ? (
              <article className="focus-card">
                <strong>{snapshot.focusedZone.name}</strong>
                <p className="muted">
                  {snapshot.focusedZone.zoneCode} / {snapshot.focusedZone.level}
                </p>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">当日能耗</span>
                    <strong>{snapshot.focusedZone.consumption} kWh</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">占比</span>
                    <strong>{snapshot.focusedZone.share}%</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">可用率</span>
                    <strong>{snapshot.focusedZone.availabilityRate}%</strong>
                  </article>
                </div>
                <p>{snapshot.focusedZone.suggestedAction}</p>
              </article>
            ) : (
              <p className="muted">当前暂无焦点区域。</p>
            )}
          </Panel>
        </div>
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="区域对比" eyebrow="Zone Board">
          <div className="building-grid">
            {snapshot.zoneBoard.map((zone) => (
              <article className="building-card" key={zone.id}>
                <div className="building-card__head">
                  <div>
                    <strong>{zone.name}</strong>
                    <p className="muted">
                      {zone.zoneCode} / {zone.level}
                    </p>
                  </div>
                  <StatusPill tone={zone.tone}>#{zone.rank}</StatusPill>
                </div>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">能耗</span>
                    <strong>{zone.consumption} kWh</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">占比</span>
                    <strong>{zone.share}%</strong>
                  </article>
                </div>
                <ProgressBar value={zone.availabilityRate} />
                <p>{zone.suggestedAction}</p>
              </article>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="分项结构" eyebrow="System Mix">
            <div className="stack">
              {snapshot.systemSignals.map((system) => (
                <article className="metric-row" key={system.label}>
                  <div className="metric-row__title">
                    <div>
                      <strong>{system.label}</strong>
                      <p className="muted">{system.suggestedAction}</p>
                    </div>
                    <StatusPill tone={system.tone}>{system.value}%</StatusPill>
                  </div>
                  <ProgressBar value={system.value} />
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="节能动作" eyebrow="Next Moves">
            <div className="stack">
              {snapshot.optimizationActions.map((item) => (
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
