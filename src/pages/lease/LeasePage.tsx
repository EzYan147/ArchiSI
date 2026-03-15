import { leaseWorkbenchService } from "../../services/lease/leaseWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { BarChart } from "../../shared/ui/BarChart";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function LeasePage() {
  const workbench = useAsyncData(leaseWorkbenchService.getLeaseWorkbench);

  if (workbench.error) {
    return <StateNotice title="工单维保模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载工单维保模块" message="正在准备工单节奏、维保计划和重点区域建议。" />;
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
        <Panel
          title="焦点工单"
          eyebrow="Work Order Focus"
          action={snapshot.focusedWorkOrder ? <StatusPill tone={snapshot.focusedWorkOrder.tone}>{snapshot.focusedWorkOrder.status}</StatusPill> : null}
        >
          {snapshot.focusedWorkOrder ? (
            <div className="stack">
              <article className="focus-card">
                <strong>{snapshot.focusedWorkOrder.title}</strong>
                <p className="muted">
                  {snapshot.focusedWorkOrder.zoneName} / {snapshot.focusedWorkOrder.zoneLevel} / {snapshot.focusedWorkOrder.category}
                </p>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">影响面积</span>
                    <strong>{snapshot.focusedWorkOrder.impactArea} 平方米</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">单位成本</span>
                    <strong>{snapshot.focusedWorkOrder.costPerArea} 元/平方米</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">SLA 截止</span>
                    <strong>{snapshot.focusedWorkOrder.slaDueAt}</strong>
                  </article>
                </div>
                <p>{snapshot.focusedWorkOrder.nextMilestone}</p>
              </article>

              <Panel title="工单队列" eyebrow="Work Orders" className="panel--embedded">
                <div className="stack">
                  {snapshot.workOrderTable.map((order) => (
                    <article className="table-row" key={order.id}>
                      <div>
                        <strong>{order.title}</strong>
                        <p className="muted">
                          {order.zoneName} / {order.assigneeTeam} / 费用 {order.estimatedCost.toLocaleString()} 元
                        </p>
                      </div>
                      <div className="table-row__meta">
                        <StatusPill tone={order.tone}>{order.status}</StatusPill>
                        <span className="muted">{order.slaDueAt}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </Panel>
            </div>
          ) : (
            <p className="muted">当前暂无焦点工单。</p>
          )}
        </Panel>

        <div className="stack">
          <Panel title="维保计划优先级" eyebrow="Plan Board">
            <div className="stack">
              {snapshot.planBoard.map((plan) => (
                <article className="lead-card" key={plan.id}>
                  <div className="lead-card__header">
                    <strong>{plan.taskName}</strong>
                    <StatusPill tone={plan.tone}>{plan.priorityScore} 分</StatusPill>
                  </div>
                  <p className="muted">
                    {plan.taskType} / 点位 {plan.pointCount} 个 / 预算 {plan.budget.toLocaleString()} 元
                  </p>
                  <div className="metric-inline">
                    <span>{plan.zoneName}</span>
                    <span>就绪度 {plan.readinessScore}%</span>
                  </div>
                  <p>{plan.recommendation}</p>
                  <p className="muted">下一步: {plan.nextAction}</p>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="工单类型分布" eyebrow="Task Mix">
            <BarChart items={snapshot.taskMix} suffix=" 单" />
          </Panel>
        </div>
      </div>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="重点区域建议" eyebrow="Zone Opportunities">
          <div className="building-grid">
            {snapshot.zoneOpportunities.map((zone) => (
              <article className="building-card" key={zone.id}>
                <div className="building-card__head">
                  <div>
                    <strong>{zone.name}</strong>
                    <p className="muted">
                      {zone.zoneCode} / {zone.level}
                    </p>
                  </div>
                  <StatusPill tone={zone.matchedPlanCount > 0 ? "success" : "warning"}>{zone.matchedPlanCount} 项计划</StatusPill>
                </div>
                <div className="ops-grid">
                  <article className="signal-card">
                    <span className="muted">影响面积</span>
                    <strong>{zone.issueArea} 平方米</strong>
                  </article>
                  <article className="signal-card">
                    <span className="muted">可用率</span>
                    <strong>{zone.availabilityRate}%</strong>
                  </article>
                </div>
                <ProgressBar value={zone.availabilityRate} />
                <div className="chip-wrap">
                  {zone.topTaskNames.length > 0 ? (
                    zone.topTaskNames.map((taskName) => (
                      <StatusPill key={taskName} tone="info">
                        {taskName}
                      </StatusPill>
                    ))
                  ) : (
                    <StatusPill tone="neutral">待补充计划</StatusPill>
                  )}
                </div>
                <p>{zone.recommendedAction}</p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="后续动作" eyebrow="Next Moves">
          <div className="stack">
            {snapshot.followUps.map((item) => (
              <article className="signal-card" key={item}>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
