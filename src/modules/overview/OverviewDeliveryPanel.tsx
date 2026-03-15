import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { Panel } from "../../shared/ui/Panel";
import { ProgressBar } from "../../shared/ui/ProgressBar";

type OverviewDeliveryPanelProps = {
  overview: OverviewSnapshot;
};

export function OverviewDeliveryPanel({ overview }: OverviewDeliveryPanelProps) {
  return (
    <Panel title="维保与整治计划" eyebrow="Programs">
      <div className="delivery-rail">
        {overview.maintenancePrograms.map((program) => (
          <article className="delivery-card" key={program.stage}>
            <div className="list-card__header">
              <strong>{program.stage}</strong>
              <span>{program.percent}%</span>
            </div>
            <ProgressBar value={program.percent} />
            <p className="muted">{program.summary}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
