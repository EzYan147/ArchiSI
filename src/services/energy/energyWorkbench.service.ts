import { buildingService } from "../building/building.service";
import { energyService } from "./energy.service";
import type {
  BuildingItem,
  EnergySystemSignal,
  EnergyWorkbenchSnapshot,
  StatusTone,
} from "../../shared/types/smart-park";

function getZoneCode(zone: BuildingItem) {
  return zone.id.replace("ZONE-", "");
}

function getZoneTone(zone: BuildingItem, consumption: number, topConsumption: number): StatusTone {
  if (consumption >= topConsumption * 0.95) return "warning";
  if (zone.status === "attention") return "critical";
  if (zone.status === "warning") return "warning";
  return "success";
}

function getZoneAction(zone: BuildingItem, consumption: number, rank: number) {
  if (rank === 1) return "优先检查空调、照明和公共区设备的峰时控制策略。";
  if (zone.availabilityRate < 95 && consumption > 1500) return "设备可用率偏低但能耗仍高，建议排查设备空转与联锁策略。";
  if (zone.status !== "stable") return "建议联动告警、工单和 BIM 场景，确认能耗异常源头。";
  return "当前能耗表现平稳，可作为节能基线继续观察。";
}

function getSystemTone(system: { value: number }): StatusTone {
  if (system.value >= 35) return "critical";
  if (system.value >= 18) return "warning";
  return "info";
}

function getSystemAction(system: { label: string }) {
  if (system.label.includes("空调")) return "优先核查空调主机群控、送风策略和换季参数。";
  if (system.label.includes("照明")) return "建议复核公共区照明时段表与感应控制策略。";
  if (system.label.includes("电扶梯")) return "建议联动扶梯运行时长与客流时段做精细化启停。";
  if (system.label.includes("给排水")) return "建议排查夜间基荷和循环泵策略，避免持续空转。";
  return "保持持续监测，并结合弱电机房负载变化做趋势跟踪。";
}

export const energyWorkbenchService = {
  async getEnergyWorkbench(): Promise<EnergyWorkbenchSnapshot> {
    const [energy, zones] = await Promise.all([energyService.getEnergySnapshot(), buildingService.getBuildings()]);

    const total = energy.summary.todayTotal;
    const targetGap = energy.summary.target - total;
    const targetProgress = Math.round((total / Math.max(energy.summary.target, 1)) * 100);

    const zoneBoard = energy.byZone
      .map((item, index, source) => {
        const zone = zones.find((candidate) => candidate.name === item.label);
        const topConsumption = source[0]?.value ?? item.value;
        const fallback: BuildingItem = zone ?? {
          id: `ZONE-${item.label}`,
          name: item.label,
          level: "未定义层级",
          availabilityRate: 0,
          issueArea: 0,
          energyUse: item.value,
          maintenanceLoad: 0,
          status: "stable",
        };
        const rank = index + 1;

        return {
          ...fallback,
          zoneCode: zone ? getZoneCode(zone) : item.label,
          consumption: item.value,
          share: Math.round((item.value / Math.max(total, 1)) * 100),
          rank,
          tone: getZoneTone(fallback, item.value, topConsumption),
          suggestedAction: getZoneAction(fallback, item.value, rank),
        };
      })
      .sort((left, right) => right.consumption - left.consumption);

    const systemSignals: EnergySystemSignal[] = energy.bySystem.map((item) => ({
      label: item.label,
      value: item.value,
      tone: getSystemTone(item),
      suggestedAction: getSystemAction(item),
    }));

    const averageTrend = Math.round(
      energy.trend.reduce((sum, item) => sum + item.value, 0) / Math.max(energy.trend.length, 1),
    );
    const peakTrend = [...energy.trend].sort((left, right) => right.value - left.value)[0] ?? null;
    const latestTrend = energy.trend[energy.trend.length - 1] ?? null;
    const previousTrend = energy.trend[energy.trend.length - 2] ?? latestTrend;
    const latestDelta =
      latestTrend && previousTrend
        ? (((latestTrend.value - previousTrend.value) / Math.max(previousTrend.value, 1)) * 100).toFixed(1)
        : "0.0";

    return {
      summary: [
        { label: "今日总能耗", value: `${total} kWh`, hint: `目标 ${energy.summary.target} kWh`, tone: "accent" },
        { label: "目标余量", value: `${Math.abs(targetGap)} kWh`, hint: targetGap >= 0 ? "当前仍在控制线内" : "当前已超出目标线", tone: targetGap >= 0 ? "default" : "warning" },
        { label: "峰值时段", value: energy.summary.peakHour, hint: "适合联动空调、照明与电扶梯策略。" },
        { label: "碳减排", value: `${energy.summary.carbonReduction} t`, hint: `环比 ${energy.summary.monthOnMonth}%`, tone: energy.summary.monthOnMonth <= 0 ? "accent" : "warning" },
      ],
      targetProgress,
      targetGap,
      trend: energy.trend,
      trendInsights: [
        { label: "周均负荷", value: `${averageTrend} kWh`, hint: "用于对比每日基准能耗。" },
        { label: "峰值日", value: peakTrend ? `${peakTrend.label} / ${peakTrend.value} kWh` : "--", hint: "建议回看当日设备运行策略。" },
        { label: "最近变化", value: `${latestDelta}%`, hint: latestTrend ? `${latestTrend.label} 相比前一日` : "等待趋势数据" },
      ],
      focusedZone: zoneBoard[0] ?? null,
      zoneBoard: zoneBoard.slice(0, 4),
      systemSignals,
      optimizationActions: [
        systemSignals[0] ? `优先处理 ${systemSignals[0].label} 分项: ${systemSignals[0].suggestedAction}` : "当前暂无重点分项。",
        zoneBoard[0] ? `建议把 ${zoneBoard[0].name} 设为本周节能复盘重点区域。` : "当前暂无重点区域。",
        targetGap >= 0 ? `当前比目标线低 ${targetGap} kWh，可继续保持峰时控制策略。` : `当前高于目标线 ${Math.abs(targetGap)} kWh，建议尽快压降高负荷时段。`,
      ],
    };
  },
};
