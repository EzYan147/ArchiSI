export type AppModule = {
  key:
    | "dashboard"
    | "alerts"
    | "buildings"
    | "scene3d"
    | "drawings"
    | "documents"
    | "ifc"
    | "monitor"
    | "lease"
    | "energy"
    | "miniapp"
    | "cim";
  label: string;
  shortLabel: string;
  path: string;
  description: string;
};

export const appModules: AppModule[] = [
  {
    key: "dashboard",
    label: "站房总览",
    shortLabel: "总览",
    path: "/",
    description: "武汉站站房的物业态势、设备告警、维保计划和区域健康总览。",
  },
  {
    key: "alerts",
    label: "设备告警",
    shortLabel: "告警",
    path: "/alerts",
    description: "设备事件分级、状态跟踪、焦点事件与处置建议。",
  },
  {
    key: "buildings",
    label: "区域资产",
    shortLabel: "区域",
    path: "/zones",
    description: "站房功能区、设备覆盖、能耗排序和重点层级定位。",
  },
  {
    key: "scene3d",
    label: "BIM 场景",
    shortLabel: "BIM",
    path: "/scene-3d",
    description: "站房模型浏览、层级切换、设备定位和工单联动入口。",
  },
  {
    key: "drawings",
    label: "图纸查看",
    shortLabel: "图纸",
    path: "/drawings",
    description: "站房图纸、版本摘要和 PDF 审图工作台。",
  },
  {
    key: "documents",
    label: "资料中心",
    shortLabel: "资料",
    path: "/documents",
    description: "图纸、模型、手册、报告与维保合同的统一管理。",
  },
  {
    key: "ifc",
    label: "IFC 解析",
    shortLabel: "IFC",
    path: "/ifc",
    description: "浏览器侧 IFC 导入、构件拾取与设备属性映射预留。",
  },
  {
    key: "monitor",
    label: "监控联动",
    shortLabel: "监控",
    path: "/monitor",
    description: "视频点位、设备健康、区域风险与处置建议。",
  },
  {
    key: "lease",
    label: "工单维保",
    shortLabel: "工单",
    path: "/work-orders",
    description: "维修工单、计划维保、重点区域和后续动作收口。",
  },
  {
    key: "energy",
    label: "能耗分析",
    shortLabel: "能耗",
    path: "/energy",
    description: "站房总能耗、趋势、分区域对比和分系统结构。",
  },
  {
    key: "miniapp",
    label: "移动巡检",
    shortLabel: "巡检",
    path: "/mobile-inspection",
    description: "移动巡检、扫码报修、现场反馈和闭环效率。",
  },
  {
    key: "cim",
    label: "空间态势",
    shortLabel: "CIM",
    path: "/cim",
    description: "图层、资产健康和事件节点的轻量化空间展示。",
  },
];
