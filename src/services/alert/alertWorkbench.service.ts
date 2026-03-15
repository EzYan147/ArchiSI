import { alertService } from "./alert.service";
import type { AlertItem, AlertWorkbenchSnapshot } from "../../shared/types/smart-park";

export function normalizeAlertStatus(status: string): "open" | "processing" | "resolved" {
  if (status.includes("已恢复") || status.includes("已确认")) {
    return "resolved";
  }

  if (status.includes("处理")) {
    return "processing";
  }

  return "open";
}

function getSuggestions(alert: AlertItem | null): string[] {
  if (!alert) {
    return ["当前没有需要立刻升级的设备事件。", "后续可把告警确认与工单派发直接打通。"];
  }

  return [
    `优先确认 ${alert.zone} 的现场状态是否已变化。`,
    `核查 ${alert.source} 最近 30 分钟的波动和历史记录。`,
    "如事件持续存在，建议自动生成工单并推送到移动巡检端。",
  ];
}

export function buildAlertWorkbench(alerts: AlertItem[]): AlertWorkbenchSnapshot {
  const highlightedAlert = alerts.find((item) => item.level === "critical") ?? alerts[0] ?? null;

  return {
    stats: {
      total: alerts.length,
      critical: alerts.filter((item) => item.level === "critical").length,
      warning: alerts.filter((item) => item.level === "warning").length,
      info: alerts.filter((item) => item.level === "info").length,
      open: alerts.filter((item) => normalizeAlertStatus(item.status) === "open").length,
      processing: alerts.filter((item) => normalizeAlertStatus(item.status) === "processing").length,
      resolved: alerts.filter((item) => normalizeAlertStatus(item.status) === "resolved").length,
    },
    alerts,
    highlightedAlert,
    responseSuggestions: getSuggestions(highlightedAlert),
  };
}

export const alertWorkbenchService = {
  async getAlertWorkbench(): Promise<AlertWorkbenchSnapshot> {
    const alerts = await alertService.getAlerts();
    return buildAlertWorkbench(alerts);
  },
};
