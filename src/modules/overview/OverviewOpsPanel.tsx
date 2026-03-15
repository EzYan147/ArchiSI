import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { Panel } from "../../shared/ui/Panel";
import { StatusPill } from "../../shared/ui/StatusPill";

type OverviewOpsPanelProps = {
  overview: OverviewSnapshot;
};

export function OverviewOpsPanel({ overview }: OverviewOpsPanelProps) {
  return (
    <Panel title="今日工作面板" eyebrow="Ops Board">
      <div className="ops-grid">
        {overview.operations.map((operation) => (
          <article className="signal-card" key={operation.id}>
            <StatusPill tone={operation.tone}>{operation.tone}</StatusPill>
            <strong>{operation.title}</strong>
            <p className="muted">{operation.detail}</p>
          </article>
        ))}
      </div>
      <div className="quick-actions">
        {overview.quickActions.map((action) => (
          <button className="quick-action" key={action} type="button">
            {action}
          </button>
        ))}
      </div>
    </Panel>
  );
}
