import type { OverviewSnapshot } from "../../shared/types/smart-park";
import { StatusPill } from "../../shared/ui/StatusPill";

type OverviewHeroProps = {
  overview: OverviewSnapshot;
};

export function OverviewHero({ overview }: OverviewHeroProps) {
  return (
    <section className="hero-banner hero-banner--dashboard">
      <div className="hero-banner__layout">
        <div>
          <div className="eyebrow">站房物业与设备维保平台</div>
          <h3 className="hero-banner__title">把区域资产、设备事件、维保计划和模型资料放进同一块工作台。</h3>
          <p className="hero-banner__text">
            当前聚焦 {overview.station.name}。首页已经切到站房总览聚合层，后续接真实后端时只需要替换 adapter。
          </p>
          <div className="hero-banner__chips">
            <StatusPill tone="info">{overview.station.location}</StatusPill>
            <StatusPill tone="success">{overview.station.weather}</StatusPill>
            <StatusPill tone="warning">活动告警 {overview.station.activeAlerts}</StatusPill>
          </div>
        </div>

        <div className="hero-banner__rail">
          <div className="hero-spotlight">
            <span>稳定样板区</span>
            <strong>{overview.zoneLeader.name}</strong>
            <p>{overview.zoneLeader.highlight}</p>
          </div>
          <div className="hero-spotlight">
            <span>重点保障区</span>
            <strong>{overview.attentionZone.name}</strong>
            <p>{overview.attentionZone.highlight}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
