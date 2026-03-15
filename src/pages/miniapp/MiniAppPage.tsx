import { miniAppWorkbenchService } from "../../services/miniapp/miniappWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function MiniAppPage() {
  const workbench = useAsyncData(miniAppWorkbenchService.getMiniAppWorkbench);

  if (workbench.error) {
    return <StateNotice title="移动巡检模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载移动巡检模块" message="正在准备巡检人员、工具闭环率和现场反馈。" />;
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
        <Panel title="焦点工具" eyebrow="Focus Tool" action={snapshot.focusTool ? <StatusPill tone={snapshot.focusTool.tone}>{snapshot.focusTool.submissions} 次提交</StatusPill> : null}>
          {snapshot.focusTool ? (
            <div className="stack">
              <article className="focus-card">
                <strong>{snapshot.focusTool.name}</strong>
                <p className="muted">{snapshot.focusTool.suggestedAction}</p>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">提交次数</span>
                    <strong>{snapshot.focusTool.submissions}</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">完成率</span>
                    <strong>{snapshot.focusTool.completionRate}%</strong>
                  </article>
                </div>
                <ProgressBar value={snapshot.focusTool.completionRate} />
              </article>

              <Panel title="工具队列" eyebrow="Tool Board" className="panel--embedded">
                <div className="stack">
                  {snapshot.toolBoard.map((tool) => (
                    <article className="metric-row" key={tool.name}>
                      <div className="metric-row__title">
                        <div>
                          <strong>{tool.name}</strong>
                          <p className="muted">{tool.suggestedAction}</p>
                        </div>
                        <StatusPill tone={tool.tone}>{tool.submissions} 次</StatusPill>
                      </div>
                      <ProgressBar value={tool.completionRate} />
                    </article>
                  ))}
                </div>
              </Panel>
            </div>
          ) : (
            <p className="muted">当前暂无焦点工具。</p>
          )}
        </Panel>

        <div className="stack">
          <Panel title="现场反馈队列" eyebrow="Field Reports">
            <div className="stack">
              {snapshot.fieldReportBoard.map((report) => (
                <article className="list-card" key={report.id}>
                  <div className="list-card__header">
                    <StatusPill tone={report.tone}>{report.sentiment}</StatusPill>
                    <span className="muted">{report.status}</span>
                  </div>
                  <p>{report.content}</p>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="情绪分布" eyebrow="Sentiment Mix">
            <BarChart items={snapshot.sentimentMix} suffix=" 条" />
          </Panel>
        </div>
      </div>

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
  );
}
