export const modelsData = [
  {
    id: "model-wuhan-xkt",
    name: "武汉站站房 XKT 模型",
    type: "xkt",
    zoneId: "ZONE-HALL",
    fileUrl: "https://smart-park-assets.oss-cn-beijing.aliyuncs.com/test.xkt",
    floors: [
      { id: "level-entry", name: "进站层", level: 1 },
      { id: "level-concourse", name: "候车层", level: 2 },
      { id: "level-platform", name: "站台层", level: 3 },
      { id: "level-exit", name: "出站层", level: 4 },
      { id: "level-mep", name: "夹层机房", level: 5 },
    ],
    capabilities: {
      section: true,
      pick: true,
      propertyPanel: true,
    },
  },
  {
    id: "model-wuhan-ifc",
    name: "武汉站站房 IFC 模型",
    type: "ifc",
    zoneId: "ZONE-HALL",
    fileUrl: "https://smart-park-assets.oss-cn-beijing.aliyuncs.com/test.ifc",
    floors: [
      { id: "level-entry", name: "进站层", level: 1 },
      { id: "level-concourse", name: "候车层", level: 2 },
      { id: "level-platform", name: "站台层", level: 3 },
      { id: "level-exit", name: "出站层", level: 4 },
      { id: "level-mep", name: "夹层机房", level: 5 },
    ],
    capabilities: {
      section: true,
      pick: true,
      propertyPanel: true,
    },
  },
];

export const sceneData = {
  focusedZone: "主候车厅",
  currentLevel: "候车层",
  levels: ["进站层", "候车层", "站台层", "出站层", "夹层机房"],
  quickActions: ["重置视角", "剖切分析", "构件属性", "设备定位", "联动工单"],
  viewerStats: [
    { label: "当前构件", value: "3,216" },
    { label: "聚焦层级", value: "候车层" },
    { label: "场景加载", value: "97%" },
  ],
};

export const ifcData = {
  sampleFile: "wuhan-station-main.ifc",
  sampleSize: "61.9 MB",
  localOnly: true,
  capabilities: ["本地导入", "构件拾取", "属性面板", "层级聚焦", "剖切模式"],
  propertyPreview: [
    { key: "构件名称", value: "Escalator E-03" },
    { key: "构件类型", value: "自动扶梯" },
    { key: "构件 ID", value: "IFC-WS-ESC-003" },
    { key: "所属区域", value: "主候车厅" },
  ],
};
