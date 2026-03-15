import { modelWorkbenchService } from "../../services/model/modelWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function Scene3DPage() {
  const workbench = useAsyncData(modelWorkbenchService.getSceneWorkbench);

  if (workbench.error) {
    return <StateNotice title="BIM 场景加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载 BIM 场景模块" message="正在准备模型摘要、层级控制和场景侧栏。" />;
  }

  const snapshot = workbench.data;

  return (
    <div className="page-grid">
      <section className="viewport-stage viewport-stage--model">
        <div className="viewport-stage__overlay">
          <div className="eyebrow">Model Workspace</div>
          <h3 className="viewport-stage__title">{snapshot.scene.focusedZone}</h3>
          <p className="viewport-stage__text">
            当前先维持高保真模型舞台，但页面结构已经按真实站房 BIM 工作台组织。后续接入 XKT / Three.js 时可以直接把舞台容器替换成渲染区。
          </p>
        </div>
        <div className="viewport-stage__hud">
          {snapshot.scene.viewerStats.map((item) => (
            <div className="hud-card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="model-grid">
        <div className="stack">
          <Panel title="层级控制" eyebrow="Levels">
            <div className="stack">
              {snapshot.levelHighlights.map((level) => (
                <div className="metric-row" key={level.level}>
                  <div className="metric-row__title">
                    <div>
                      <strong>{level.level}</strong>
                      <p className="muted">模型面积 {level.area}</p>
                    </div>
                    <StatusPill tone={level.level === snapshot.scene.currentLevel ? "info" : "neutral"}>
                      {level.level === snapshot.scene.currentLevel ? "当前层级" : "可切换"}
                    </StatusPill>
                  </div>
                  <ProgressBar value={level.utilization} />
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="图层与渲染" eyebrow="Layers">
            <div className="chip-wrap">
              {snapshot.layers.map((layer) => (
                <button className={`chip-button ${layer.active ? "chip-button--active" : ""}`} key={layer.id} type="button">
                  {layer.name}
                </button>
              ))}
            </div>
            <div className="chip-wrap">
              {snapshot.renderModes.map((mode) => (
                <StatusPill key={mode} tone="info">
                  {mode}
                </StatusPill>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="场景状态" eyebrow="Scene Health">
            <div className="ops-grid">
              {snapshot.sceneHealth.map((item) => (
                <article className="signal-card" key={item.label}>
                  <span className="muted">{item.label}</span>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="聚焦区域" eyebrow="Zone Context">
            {snapshot.focusedZone ? (
              <div className="focus-card">
                <strong>{snapshot.focusedZone.name}</strong>
                <p className="muted">
                  {snapshot.focusedZone.level} / 可用率 {snapshot.focusedZone.availabilityRate}% / 能耗 {snapshot.focusedZone.energyUse} kWh
                </p>
                <div className="metric-inline">
                  <StatusPill tone="success">影响面积 {snapshot.focusedZone.issueArea} 平方米</StatusPill>
                  <StatusPill tone={snapshot.focusedZone.status === "stable" ? "success" : "warning"}>
                    {snapshot.focusedZone.status}
                  </StatusPill>
                </div>
                <p>这里后续可以直接挂接到区域资产页、工单历史和设备定位联动。</p>
              </div>
            ) : (
              <p className="muted">当前没有匹配到区域信息。</p>
            )}
          </Panel>

          <Panel title="接入注意点" eyebrow="Watch Items">
            <div className="stack">
              {snapshot.watchItems.map((item) => (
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
