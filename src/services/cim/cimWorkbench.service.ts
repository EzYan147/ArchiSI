import { cimService } from "./cim.service";
import type { CimAssetSignal, CimEventSignal, CimWorkbenchSnapshot, StatusTone } from "../../shared/types/smart-park";

function getAssetTone(asset: { health: number; maintenanceDue: boolean }): StatusTone {
  if (asset.maintenanceDue && asset.health < 80) return "critical";
  if (asset.maintenanceDue || asset.health < 85) return "warning";
  return "success";
}

function getAssetAction(asset: { type: string; zone: string; maintenanceDue: boolean; health: number }) {
  if (asset.maintenanceDue) return `建议优先安排 ${asset.zone} 的 ${asset.type} 检修，并同步工单与现场照片。`;
  if (asset.health < 85) return `建议持续观察 ${asset.zone} 的 ${asset.type} 健康分，并纳入重点巡检路线。`;
  return `${asset.zone} 的 ${asset.type} 状态稳定，可作为空间运行基线。`;
}

function getEventTone(severity: "critical" | "warning" | "info"): StatusTone {
  if (severity === "critical") return "critical";
  if (severity === "warning") return "warning";
  return "info";
}

function getEventAction(event: { zone: string; severity: "critical" | "warning" | "info" }) {
  if (event.severity === "critical") return `建议立即联动 ${event.zone} 的现场值守、视频与工单。`;
  if (event.severity === "warning") return `建议持续观察 ${event.zone} 的变化趋势，并预留升级路径。`;
  return "该事件适合作为空间运行记录沉淀到区域履历中。";
}

export const cimWorkbenchService = {
  async getCimWorkbench(): Promise<CimWorkbenchSnapshot> {
    const cim = await cimService.getCimSnapshot();

    const layers = cim.layers.map((layer) => ({
      ...layer,
      assetCount: cim.assets.filter((asset) => asset.layer === layer.name).length,
    }));

    const assetBoard: CimAssetSignal[] = [...cim.assets]
      .map((asset) => ({
        ...asset,
        tone: getAssetTone(asset),
        suggestedAction: getAssetAction(asset),
      }))
      .sort((left, right) => {
        const leftPriority = left.maintenanceDue ? 1 : 0;
        const rightPriority = right.maintenanceDue ? 1 : 0;
        return rightPriority - leftPriority || left.health - right.health;
      });

    const eventBoard: CimEventSignal[] = [...cim.events]
      .map((event) => ({
        ...event,
        tone: getEventTone(event.severity),
        suggestedAction: getEventAction(event),
      }))
      .sort((left, right) => {
        const leftPriority = left.severity === "critical" ? 2 : left.severity === "warning" ? 1 : 0;
        const rightPriority = right.severity === "critical" ? 2 : right.severity === "warning" ? 1 : 0;
        return rightPriority - leftPriority;
      });

    return {
      summary: [
        { label: "激活图层", value: `${layers.filter((layer) => layer.active).length}/${layers.length}`, hint: "当前纳入站房空间工作台的图层数。", tone: "accent" },
        { label: "资产数量", value: `${assetBoard.length}`, hint: "当前已映射到图层的空间资产样本。" },
        { label: "待维保资产", value: `${assetBoard.filter((asset) => asset.maintenanceDue).length}`, hint: "建议与工单和巡检联动收口。", tone: "warning" },
        { label: "事件节点", value: `${eventBoard.length}`, hint: "用于联动空间上下文和处置动作。" },
      ],
      layers,
      focusAsset: assetBoard[0] ?? null,
      assetBoard,
      eventBoard,
      nextActions: [
        assetBoard[0] ? `优先处理 ${assetBoard[0].zone} 的 ${assetBoard[0].type}。` : "当前暂无重点资产。",
        eventBoard[0] ? `建议把 ${eventBoard[0].title} 设为 CIM 默认事件焦点。` : "当前暂无重点事件。",
        layers.some((layer) => !layer.active) ? "后续可补充更多图层开关与联动过滤逻辑。" : "当前图层状态稳定，可继续补充细粒度空间联动。",
      ],
    };
  },
};
