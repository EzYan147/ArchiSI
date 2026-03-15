import { alertService } from "../../services/alert/alert.service";
import { buildingService } from "../../services/building/building.service";
import { deviceService } from "../../services/device/device.service";
import { energyService } from "../../services/energy/energy.service";
import { parkService } from "../../services/park/park.service";
import type {
  AlertItem,
  BuildingItem,
  OverviewBuildingInsight,
  OverviewOperationItem,
  OverviewSnapshot,
} from "../../shared/types/smart-park";

function withZoneHighlight(zone: BuildingItem): OverviewBuildingInsight {
  let highlight = `当前问题影响面积 ${zone.issueArea} 平方米。`;

  if (zone.status === "attention") {
    highlight = `维护负载 ${zone.maintenanceLoad} 分，需要联动工单与巡检重点收口。`;
  } else if (zone.status === "warning") {
    highlight = `设备可用率 ${zone.availabilityRate}% ，建议继续跟踪重点设备。`;
  } else if (zone.maintenanceLoad <= 60) {
    highlight = "运行稳定，可作为标准化维保样板区域。";
  }

  return {
    ...zone,
    highlight,
  };
}

function buildOperations(alerts: AlertItem[], onlineRate: number, inspectionRate: number): OverviewOperationItem[] {
  const criticalCount = alerts.filter((item) => item.level === "critical").length;
  const activeCount = alerts.filter((item) => !["已确认", "已恢复"].includes(item.status)).length;

  return [
    {
      id: "op-1",
      title: `${criticalCount} 条高优先级事件待处置`,
      detail: alerts[0] ? `优先处理: ${alerts[0].title}` : "当前暂无高优先级事件。",
      tone: criticalCount > 0 ? "critical" : "success",
    },
    {
      id: "op-2",
      title: `设备在线率 ${onlineRate}%`,
      detail: onlineRate < 95 ? "建议优先核查扶梯、消防和照明链路的离线设备。" : "在线率稳定，可继续推进模型与工单联动。",
      tone: onlineRate < 95 ? "warning" : "info",
    },
    {
      id: "op-3",
      title: `巡检完成率 ${inspectionRate}%`,
      detail: inspectionRate < 90 ? "夜班仍有补点空间，建议重点检查机房与站台层。" : "巡检执行平稳，可持续沉淀标准作业模板。",
      tone: inspectionRate < 90 ? "warning" : "success",
    },
    {
      id: "op-4",
      title: `${activeCount} 条事件仍在流转`,
      detail: "建议把告警、工单、移动巡检放在同一处置链路中闭环。",
      tone: activeCount > 0 ? "info" : "success",
    },
  ];
}

export const overviewMockAdapter = {
  async getOverviewSnapshot(): Promise<OverviewSnapshot> {
    const [station, maintenancePrograms, alerts, zones, devices, energy] = await Promise.all([
      parkService.getParkSummary(),
      parkService.getDeliveryProgress(),
      alertService.getAlerts(),
      buildingService.getBuildings(),
      deviceService.getDevices(),
      energyService.getEnergySnapshot(),
    ]);

    const onlineDevices = devices.filter((item) => item.online).length;
    const onlineRate = Math.round((onlineDevices / Math.max(devices.length, 1)) * 100);
    const criticalAlerts = alerts.filter((item) => item.level === "critical");
    const zoneInsights = zones.map(withZoneHighlight);
    const zoneLeader = [...zoneInsights].sort((left, right) => right.availabilityRate - left.availabilityRate)[0];
    const attentionZone =
      [...zoneInsights].sort((left, right) => right.maintenanceLoad - left.maintenanceLoad)[0] ?? zoneLeader;

    return {
      station,
      metrics: [
        {
          label: "今日新增工单",
          value: station.todayWorkOrders.toLocaleString(),
          hint: `在岗 ${station.onDutyStaff} 人`,
          tone: "accent",
        },
        {
          label: "设备可用率",
          value: `${onlineRate}%`,
          hint: `目标 ${station.availabilityTarget}%`,
        },
        {
          label: "活动告警",
          value: `${alerts.length}`,
          hint: `Critical ${criticalAlerts.length} 条`,
          tone: "warning",
        },
        {
          label: "巡检完成率",
          value: `${station.inspectionCompletionRate}%`,
          hint: `在途工单 ${station.activeWorkOrders} 单`,
        },
      ],
      alertStats: {
        critical: criticalAlerts.length,
        warning: alerts.filter((item) => item.level === "warning").length,
        info: alerts.filter((item) => item.level === "info").length,
      },
      recentAlerts: alerts,
      criticalAlerts,
      maintenancePrograms,
      zones: zoneInsights,
      zoneLeader,
      attentionZone,
      energy,
      operations: buildOperations(alerts, onlineRate, station.inspectionCompletionRate),
      quickActions: ["查看告警", "派发工单", "进入 3D 模型", "打开图纸", "导出日检摘要"],
    };
  },
};
