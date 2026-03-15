import { alertService } from "../alert/alert.service";
import { buildingService } from "../building/building.service";
import { deviceService } from "./device.service";
import type {
  AlertItem,
  AlertLevel,
  BuildingItem,
  CameraItem,
  DeviceItem,
  MonitorWorkbenchSnapshot,
  StatusTone,
} from "../../shared/types/smart-park";

const streamOrder = ["流畅", "波动", "中断"] as const;

function getZoneCode(zone: BuildingItem) {
  return zone.id.replace("ZONE-", "");
}

function getMatchingAlerts(alerts: AlertItem[], zone: BuildingItem) {
  return alerts.filter((alert) => {
    const haystack = `${alert.title} ${alert.zone} ${alert.source}`;
    return haystack.includes(zone.name) || haystack.includes(zone.level);
  });
}

function getHighestAlertLevel(alerts: AlertItem[]): AlertLevel | null {
  if (alerts.some((item) => item.level === "critical")) return "critical";
  if (alerts.some((item) => item.level === "warning")) return "warning";
  if (alerts.some((item) => item.level === "info")) return "info";
  return null;
}

function getCameraTone(camera: CameraItem): StatusTone {
  if (!camera.online || camera.streamStatus === "中断") return "critical";
  if (camera.riskLevel === "high" || camera.streamStatus === "波动") return "warning";
  return "success";
}

function getDeviceTone(device: DeviceItem): StatusTone {
  if (!device.online || device.healthScore < 60) return "critical";
  if (device.healthScore < 85) return "warning";
  return "success";
}

function getCameraPriority(camera: CameraItem) {
  const riskScore = camera.riskLevel === "high" ? 3 : camera.riskLevel === "medium" ? 2 : 1;
  const streamScore = camera.streamStatus === "中断" ? 4 : camera.streamStatus === "波动" ? 2 : 0;
  const onlinePenalty = camera.online ? 0 : 5;
  return riskScore * 10 + streamScore + onlinePenalty;
}

function getDevicePriority(device: DeviceItem) {
  return (device.online ? 0 : 100) + (100 - device.healthScore);
}

function getCameraAction(camera: CameraItem, zoneName: string) {
  if (!camera.online || camera.streamStatus === "中断") return `优先恢复 ${zoneName} 的视频链路，并核查最近一次抓拍时间。`;
  if (camera.streamStatus === "波动") return `建议排查 ${zoneName} 的网络抖动和码流策略，避免误报升级。`;
  if (camera.riskLevel === "high") return `保持 ${zoneName} 的重点值守，并预留事件回放入口。`;
  return "当前点位状态稳定，可作为标准监控模板复用到其他区域。";
}

function getDeviceAction(device: DeviceItem, zoneName: string) {
  if (!device.online) return `优先核查 ${zoneName} 的 ${device.type} 离线原因，确认供电和网关状态。`;
  if (device.healthScore < 60) return `建议为 ${zoneName} 的 ${device.type} 立即生成工单，并同步模型定位。`;
  if (device.healthScore < 85) return `持续观察 ${zoneName} 的 ${device.type} 健康分，必要时加入巡检点。`;
  return `${zoneName} 的 ${device.type} 运行稳定，可继续作为健康基线。`;
}

export const monitorWorkbenchService = {
  async getMonitorWorkbench(): Promise<MonitorWorkbenchSnapshot> {
    const [devices, cameras, zones, alerts] = await Promise.all([
      deviceService.getDevices(),
      deviceService.getCameras(),
      buildingService.getBuildings(),
      alertService.getAlerts(),
    ]);

    const zoneSignals = zones
      .map((zone) => {
        const zoneDevices = devices.filter((device) => device.zoneId === zone.id);
        const zoneCameras = cameras.filter((camera) => camera.zoneId === zone.id);
        const zoneAlerts = getMatchingAlerts(alerts, zone);
        const alertLevel = getHighestAlertLevel(zoneAlerts);
        const offlineDevices = zoneDevices.length - zoneDevices.filter((device) => device.online).length;
        const interruptedCameras = zoneCameras.filter((camera) => !camera.online || camera.streamStatus === "中断").length;

        let watchSummary = "运行平稳，可继续保持常规巡检与视频抽查。";
        if (alertLevel === "critical") {
          watchSummary = "存在高优先级设备事件，建议联动现场、视频与工单立即处置。";
        } else if (offlineDevices > 0 || interruptedCameras > 0) {
          watchSummary = `需要关注 ${offlineDevices} 台离线设备和 ${interruptedCameras} 个异常视频点位。`;
        } else if (zone.status !== "stable") {
          watchSummary = "区域状态有波动，建议结合能耗与 BIM 视图进一步排查。";
        }

        return {
          ...zone,
          zoneCode: getZoneCode(zone),
          onlineDevices: zoneDevices.filter((device) => device.online).length,
          totalDevices: zoneDevices.length,
          onlineCameras: zoneCameras.filter((camera) => camera.online).length,
          totalCameras: zoneCameras.length,
          alertCount: zoneAlerts.length,
          alertLevel,
          watchSummary,
        };
      })
      .sort((left, right) => {
        const leftSeverity = left.alertLevel === "critical" ? 3 : left.alertLevel === "warning" ? 2 : left.alertLevel === "info" ? 1 : 0;
        const rightSeverity = right.alertLevel === "critical" ? 3 : right.alertLevel === "warning" ? 2 : right.alertLevel === "info" ? 1 : 0;
        return rightSeverity - leftSeverity || right.alertCount - left.alertCount || (right.totalDevices - right.onlineDevices) - (left.totalDevices - left.onlineDevices);
      });

    const priorityCameras = [...cameras]
      .sort((left, right) => getCameraPriority(right) - getCameraPriority(left))
      .map((camera) => {
        const zone = zones.find((item) => item.id === camera.zoneId);
        const zoneName = zone?.name ?? camera.zoneId;
        const zoneLevel = zone?.level ?? "未定义层级";

        return {
          ...camera,
          zoneName,
          zoneLevel,
          tone: getCameraTone(camera),
          suggestedAction: getCameraAction(camera, zoneName),
        };
      });

    const deviceFocusList = [...devices]
      .sort((left, right) => getDevicePriority(right) - getDevicePriority(left))
      .map((device) => {
        const zone = zones.find((item) => item.id === device.zoneId);
        const zoneName = zone?.name ?? device.zoneId;
        return {
          ...device,
          zoneName,
          tone: getDeviceTone(device),
          suggestedAction: getDeviceAction(device, zoneName),
        };
      });

    const totalDevices = devices.length;
    const onlineDevices = devices.filter((device) => device.online).length;
    const onlineCameras = cameras.filter((camera) => camera.online).length;
    const highRiskCameras = cameras.filter((camera) => camera.riskLevel === "high" || !camera.online || camera.streamStatus === "中断").length;
    const activeAlerts = alerts.filter((alert) => !["已恢复", "已确认"].includes(alert.status)).length;

    return {
      summary: [
        { label: "设备在线率", value: `${Math.round((onlineDevices / Math.max(totalDevices, 1)) * 100)}%`, hint: `${onlineDevices}/${totalDevices} 台设备在线` },
        { label: "视频在线率", value: `${Math.round((onlineCameras / Math.max(cameras.length, 1)) * 100)}%`, hint: `${onlineCameras}/${cameras.length} 个视频点可用`, tone: "accent" },
        { label: "高风险点位", value: `${highRiskCameras}`, hint: "优先联动视频、告警和现场核查。", tone: "warning" },
        { label: "活动告警", value: `${activeAlerts}`, hint: "建议从机电机房区与主候车厅开始排查。" },
      ],
      priorityCameras: priorityCameras.slice(0, 4),
      deviceFocusList: deviceFocusList.slice(0, 5),
      zoneSignals: zoneSignals.slice(0, 4),
      streamBuckets: streamOrder.map((label) => ({
        label,
        value: cameras.filter((camera) => camera.streamStatus === label).length,
      })),
      responsePlaybook: [
        priorityCameras[0] ? `优先查看 ${priorityCameras[0].zoneName} / ${priorityCameras[0].area}，这是当前最需要确认的视频点位。` : "当前暂无重点视频点位。",
        deviceFocusList[0] ? `建议把 ${deviceFocusList[0].zoneName} 的 ${deviceFocusList[0].type} 纳入首位工单。` : "当前暂无重点设备。",
        zoneSignals[0] ? `建议把 ${zoneSignals[0].name} 作为监控页默认聚焦区域。` : "当前暂无重点区域。",
      ],
    };
  },
};
