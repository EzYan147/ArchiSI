export const cimData = {
  layers: [
    { id: "layer-space", name: "建筑空间", active: true },
    { id: "layer-mep", name: "机电设备", active: true },
    { id: "layer-fire", name: "消防设施", active: true },
    { id: "layer-video", name: "视频监控", active: false },
    { id: "layer-work-order", name: "工单热区", active: true },
  ],
  assets: [
    { id: "AST-001", type: "自动扶梯 E-03", zone: "主候车厅", health: 52, maintenanceDue: true, layer: "机电设备" },
    { id: "AST-002", type: "消防泵 P-02", zone: "机电机房区", health: 66, maintenanceDue: true, layer: "消防设施" },
    { id: "AST-003", type: "检票闸机 G-18", zone: "检票闸机区", health: 91, maintenanceDue: false, layer: "机电设备" },
    { id: "AST-004", type: "摄像机 CAM-12", zone: "出站通廊", health: 84, maintenanceDue: false, layer: "视频监控" },
  ],
  events: [
    { id: "EVT-001", title: "主候车厅扶梯停运事件", severity: "critical", zone: "主候车厅" },
    { id: "EVT-002", title: "机电机房区消防液位预警", severity: "warning", zone: "机电机房区" },
    { id: "EVT-003", title: "检票闸机区月检完成", severity: "info", zone: "检票闸机区" },
  ],
};
