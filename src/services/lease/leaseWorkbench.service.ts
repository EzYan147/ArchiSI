import { buildingService } from "../building/building.service";
import { leaseService } from "./lease.service";
import type {
  BuildingItem,
  LeadItem,
  LeaseItem,
  LeaseWorkbenchSnapshot,
  StatusTone,
} from "../../shared/types/smart-park";

function getWorkOrderTone(status: string): StatusTone {
  if (status.includes("待派单")) return "warning";
  if (status.includes("处理")) return "critical";
  if (status.includes("复核")) return "info";
  return "success";
}

function getPlanTone(plan: LeadItem): StatusTone {
  if (plan.priorityScore >= 90 && plan.readinessScore >= 88) return "critical";
  if (plan.priorityScore >= 82) return "warning";
  return "info";
}

function getZoneCode(zone: BuildingItem) {
  return zone.id.replace("ZONE-", "");
}

function getWorkOrderMilestone(order: LeaseItem) {
  if (order.status.includes("待派单")) return "确认责任班组与到场时限，并同步移动端签收。";
  if (order.status.includes("处理")) return "推动现场处理、拍照回填和 SLA 节点跟踪。";
  if (order.status.includes("复核")) return "安排主管复核并补齐完工记录与费用信息。";
  return "沉淀为标准案例，并纳入后续巡检策略。";
}

function getPlanRecommendation(plan: LeadItem, zone: BuildingItem | undefined) {
  if (!zone) return "建议先补齐目标区域与点位清单，再安排计划窗口。";
  if (plan.priorityScore >= 90) return `优先把 ${zone.name} 设为本周维保重点区域，提前锁定夜间窗口。`;
  if (zone.maintenanceLoad >= 80) return `建议把 ${zone.name} 的计划与现有工单合并收口，避免重复进场。`;
  return `可把 ${zone.name} 作为计划性维保样板区，沉淀标准流程。`;
}

function getOpportunityAction(zone: BuildingItem, matchedPlanCount: number) {
  if (zone.status === "attention") return "建议作为运维例会重点区域，优先安排主管现场复盘。";
  if (matchedPlanCount >= 2) return "适合把多个计划合并到同一夜间窗口，减少重复封控。";
  if (zone.issueArea >= 180) return "建议先做问题面快速收口，再补齐标准巡检路线。";
  return "保持日常巡检频次，适合作为标准化执行样板区。";
}

export const leaseWorkbenchService = {
  async getLeaseWorkbench(): Promise<LeaseWorkbenchSnapshot> {
    const [workOrders, maintenancePlans, zones] = await Promise.all([
      leaseService.getLeases(),
      leaseService.getLeads(),
      buildingService.getBuildings(),
    ]);

    const workOrderTable = workOrders
      .map((order) => {
        const zone = zones.find((item) => item.id === order.zoneId);

        return {
          ...order,
          zoneName: zone?.name ?? order.zoneId,
          zoneLevel: zone?.level ?? "未定义层级",
          tone: getWorkOrderTone(order.status),
          costPerArea: Math.round(order.estimatedCost / Math.max(order.impactArea, 1)),
          nextMilestone: getWorkOrderMilestone(order),
        };
      })
      .sort((left, right) => {
        const leftPriority = left.status.includes("处理中") ? 3 : left.status.includes("待派单") ? 2 : left.status.includes("待复核") ? 1 : 0;
        const rightPriority = right.status.includes("处理中") ? 3 : right.status.includes("待派单") ? 2 : right.status.includes("待复核") ? 1 : 0;
        return rightPriority - leftPriority || right.impactArea - left.impactArea;
      });

    const planBoard = maintenancePlans
      .map((plan) => {
        const zone = zones.find((item) => item.id === plan.recommendedZoneId);

        return {
          ...plan,
          zoneName: zone?.name ?? plan.recommendedZoneId,
          zoneLevel: zone?.level ?? "未定义层级",
          tone: getPlanTone(plan),
          recommendation: getPlanRecommendation(plan, zone),
        };
      })
      .sort((left, right) => right.priorityScore - left.priorityScore || right.readinessScore - left.readinessScore);

    const zoneOpportunities = zones
      .map((zone) => {
        const matchedPlans = planBoard.filter((plan) => plan.recommendedZoneId === zone.id);
        const workloadScore = zone.maintenanceLoad + matchedPlans.length * 8 + Math.round(zone.issueArea / 10);

        return {
          ...zone,
          zoneCode: getZoneCode(zone),
          matchedPlanCount: matchedPlans.length,
          topTaskNames: matchedPlans.slice(0, 2).map((plan) => plan.taskName),
          recommendedAction: getOpportunityAction(zone, matchedPlans.length),
          workloadScore,
        };
      })
      .sort((left, right) => right.workloadScore - left.workloadScore)
      .slice(0, 4);

    const focusedWorkOrder =
      workOrderTable.find((item) => item.status.includes("处理中")) ??
      workOrderTable.find((item) => item.status.includes("待派单")) ??
      workOrderTable[0] ??
      null;

    return {
      summary: [
        { label: "在途工单", value: `${workOrders.filter((item) => item.status !== "已关闭").length}`, hint: "正在站房范围内流转的维修与保障工单。", tone: "accent" },
        { label: "待派单", value: `${workOrders.filter((item) => item.status.includes("待派单")).length}`, hint: "建议优先补齐责任班组与到场时限。", tone: "warning" },
        { label: "高优计划", value: `${planBoard.filter((item) => item.priorityScore >= 90).length}`, hint: "适合纳入本周夜间窗口的计划性工作。" },
        { label: "影响面积", value: `${workOrders.reduce((sum, item) => sum + item.impactArea, 0)} 平方米`, hint: "用于衡量当前问题覆盖范围与资源压力。" },
      ],
      focusedWorkOrder,
      workOrderTable,
      planBoard,
      zoneOpportunities,
      taskMix: workOrderTable.reduce<Array<{ label: string; value: number }>>((result, item) => {
        const current = result.find((candidate) => candidate.label === item.category);
        if (current) {
          current.value += 1;
        } else {
          result.push({ label: item.category, value: 1 });
        }
        return result;
      }, []),
      followUps: [
        focusedWorkOrder ? `优先处理工单 ${focusedWorkOrder.id}: ${focusedWorkOrder.nextMilestone}` : "当前暂无需要立刻跟进的工单。",
        planBoard[0] ? `计划 ${planBoard[0].taskName} 建议动作: ${planBoard[0].nextAction}` : "当前暂无高优先级维保计划。",
        zoneOpportunities[0] ? `建议把 ${zoneOpportunities[0].name} 设为本周重点保障区域。` : "当前暂无需要额外升级的区域。",
      ],
    };
  },
};
