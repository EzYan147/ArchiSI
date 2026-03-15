import { cimWorkbenchService } from "../../services/cim/cimWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function CimPage() {
  const workbench = useAsyncData(cimWorkbenchService.getCimWorkbench);

  if (workbench.error) {
    return <StateNotice title="空间态势模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载空间态势模块" message="正在准备图层、资产健康、事件节点和空间动作。" />;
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
        <Panel title="图层控制" eyebrow="Layers">
          <div className="chip-wrap">
            {snapshot.layers.map((layer) => (
              <button className={`chip-button ${layer.active ? "chip-button--active" : ""}`} key={layer.id} type="button">
                {layer.name} / {layer.assetCount}
              </button>
            ))}
          </div>
        </Panel>

        <Panel title="焦点资产" eyebrow="Asset Focus" action={snapshot.focusAsset ? <StatusPill tone={snapshot.focusAsset.tone}>{snapshot.focusAsset.layer}</StatusPill> : null}>
          {snapshot.focusAsset ? (
            <article className="focus-card">
              <strong>{snapshot.focusAsset.type}</strong>
              <p className="muted">
                {snapshot.focusAsset.zone} / {snapshot.focusAsset.layer}
              </p>
              <div className="ops-grid">
                <article className="signal-card">
                  <span className="muted">健康分</span>
                  <strong>{snapshot.focusAsset.health}</strong>
                </article>
                <article className="signal-card">
                  <span className="muted">维保状态</span>
                  <strong>{snapshot.focusAsset.maintenanceDue ? "待维保" : "稳定"}</strong>
                </article>
              </div>
              <ProgressBar value={snapshot.focusAsset.health} />
              <p>{snapshot.focusAsset.suggestedAction}</p>
            </article>
          ) : (
            <p className="muted">当前暂无焦点资产。</p>
          )}
        </Panel>
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="资产健康" eyebrow="Assets">
          <div className="stack">
            {snapshot.assetBoard.map((asset) => (
              <article className="metric-row" key={asset.id}>
                <div className="metric-row__title">
                  <div>
                    <strong>{asset.type}</strong>
                    <p className="muted">
                      {asset.zone} / {asset.layer}
                    </p>
                  </div>
                  <StatusPill tone={asset.tone}>{asset.maintenanceDue ? "待维保" : "稳定"}</StatusPill>
                </div>
                <ProgressBar value={asset.health} />
                <p>{asset.suggestedAction}</p>
              </article>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="事件节点" eyebrow="Events">
            <div className="stack">
              {snapshot.eventBoard.map((event) => (
                <article className="list-card" key={event.id}>
                  <div className="list-card__header">
                    <strong>{event.title}</strong>
                    <StatusPill tone={event.tone}>{event.severity}</StatusPill>
                  </div>
                  <p className="muted">{event.zone}</p>
                  <p>{event.suggestedAction}</p>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="下一步动作" eyebrow="Next Moves">
            <div className="stack">
              {snapshot.nextActions.map((item) => (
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
