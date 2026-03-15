import { modelWorkbenchService } from "../../services/model/modelWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { Panel } from "../../shared/ui/Panel";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function IfcPage() {
  const workbench = useAsyncData(modelWorkbenchService.getIfcWorkbench);

  if (workbench.error) {
    return <StateNotice title="IFC 模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载 IFC 模块" message="正在准备解析流程、属性分组和下一步动作。" />;
  }

  const snapshot = workbench.data;

  return (
    <div className="page-grid">
      <div className="two-column-grid two-column-grid--wide">
        <div className="stack">
          <Panel title="导入与解析" eyebrow="IFC Parser">
            <div className="focus-card">
              <strong>{snapshot.ifc.sampleFile}</strong>
              <p className="muted">
                文件大小 {snapshot.ifc.sampleSize} / {snapshot.ifc.localOnly ? "浏览器中解析" : "服务端解析"}
              </p>
            </div>
            <div className="stack stack--spacious">
              {snapshot.parseSteps.map((step) => (
                <article className="ifc-step-card" key={step.title}>
                  <div className="list-card__header">
                    <strong>{step.title}</strong>
                    <StatusPill tone={step.status === "done" ? "success" : step.status === "active" ? "info" : "warning"}>
                      {step.status}
                    </StatusPill>
                  </div>
                  <p className="muted">{step.detail}</p>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="当前能力" eyebrow="Capabilities">
            <div className="chip-wrap">
              {snapshot.ifc.capabilities.map((capability) => (
                <StatusPill key={capability} tone="success">
                  {capability}
                </StatusPill>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="属性分组" eyebrow="Properties">
            <div className="stack">
              {snapshot.propertyGroups.map((group) => (
                <div className="focus-card" key={group.name}>
                  <strong>{group.name}</strong>
                  <div className="stack stack--spacious">
                    {group.items.map((item) => (
                      <div className="property-row" key={item.key}>
                        <span className="muted">{item.key}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="后续动作" eyebrow="Next Actions">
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
