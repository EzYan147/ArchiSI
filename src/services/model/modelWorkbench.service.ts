import { buildingService } from "../building/building.service";
import { modelService } from "./model.service";
import type { IfcWorkbenchSnapshot, SceneWorkbenchSnapshot } from "../../shared/types/smart-park";

export const modelWorkbenchService = {
  async getSceneWorkbench(): Promise<SceneWorkbenchSnapshot> {
    const [scene, zones] = await Promise.all([modelService.getScene(), buildingService.getBuildings()]);

    const focusedZone =
      zones.find((item) => scene.focusedZone.includes(item.name)) ??
      zones.find((item) => item.name.includes(scene.focusedZone)) ??
      zones[0] ??
      null;

    return {
      scene,
      focusedZone,
      levelHighlights: scene.levels.map((level, index) => ({
        level,
        area: `${760 + index * 110} 平方米`,
        utilization: Math.max(62, 93 - index * 6),
      })),
      layers: [
        { id: "layer-space", name: "建筑空间", active: true },
        { id: "layer-mep", name: "机电设备", active: true },
        { id: "layer-fire", name: "消防设施", active: true },
        { id: "layer-workorder", name: "工单热区", active: false },
      ],
      renderModes: ["实体模式", "线框模式", "半透明聚焦", "设备高亮"],
      watchItems: [
        "楼层切换后保留相邻层半透明，便于机电检修定位。",
        "预留构件拾取、工单回查和设备履历联动入口。",
        "后续接入真实 XKT 后，可直接替换当前舞台容器。",
      ],
      sceneHealth: [
        { label: "当前模型", value: "武汉站 XKT 样例" },
        { label: "聚焦层级数", value: `${scene.levels.length} 层` },
        { label: "区域状态", value: focusedZone ? focusedZone.status : "unknown" },
      ],
    };
  },

  async getIfcWorkbench(): Promise<IfcWorkbenchSnapshot> {
    const ifc = await modelService.getIfcSnapshot();

    return {
      ifc,
      parseSteps: [
        { title: "选择 IFC 文件", status: "done", detail: `当前样例 ${ifc.sampleFile}，文件大小 ${ifc.sampleSize}。` },
        { title: "浏览器侧解析", status: "active", detail: "当前默认仅在浏览器中解析，不上传服务端。" },
        { title: "设备编码映射", status: "todo", detail: "后续可把构件属性映射到设备台账、区域和工单体系。" },
      ],
      propertyGroups: [
        { name: "基础属性", items: ifc.propertyPreview.slice(0, 2) },
        { name: "定位信息", items: ifc.propertyPreview.slice(2) },
      ],
      nextActions: ["接入真实 IFC 文件选择器。", "补充构件树、层级筛选与剖切状态。", "为属性面板预留设备编码和维保履历映射位。"],
    };
  },
};
