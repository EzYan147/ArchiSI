export const devicesData = [
  { id: "DEV-001", type: "自动扶梯", zoneId: "ZONE-HALL", online: false, healthScore: 52, lastSeen: "09:12" },
  { id: "DEV-002", type: "空调机组", zoneId: "ZONE-SEC", online: true, healthScore: 78, lastSeen: "09:14" },
  { id: "DEV-003", type: "检票闸机", zoneId: "ZONE-GATE", online: true, healthScore: 91, lastSeen: "09:13" },
  { id: "DEV-004", type: "照明控制器", zoneId: "ZONE-PLATFORM", online: true, healthScore: 73, lastSeen: "09:10" },
  { id: "DEV-005", type: "广播终端", zoneId: "ZONE-EXIT", online: true, healthScore: 88, lastSeen: "09:11" },
  { id: "DEV-006", type: "消防泵", zoneId: "ZONE-MEP", online: true, healthScore: 64, lastSeen: "09:08" },
  { id: "DEV-007", type: "配电柜", zoneId: "ZONE-MEP", online: true, healthScore: 82, lastSeen: "09:09" },
  { id: "DEV-008", type: "直梯", zoneId: "ZONE-HALL", online: true, healthScore: 94, lastSeen: "09:13" },
];

export const camerasData = [
  { id: "CAM-01", zoneId: "ZONE-HALL", area: "主候车厅扶梯口", online: true, streamStatus: "波动", lastCapture: "09:14", riskLevel: "high" },
  { id: "CAM-02", zoneId: "ZONE-SEC", area: "安检通道东侧", online: true, streamStatus: "流畅", lastCapture: "09:13", riskLevel: "medium" },
  { id: "CAM-03", zoneId: "ZONE-PLATFORM", area: "站台层设备夹道", online: false, streamStatus: "中断", lastCapture: "08:56", riskLevel: "high" },
  { id: "CAM-04", zoneId: "ZONE-MEP", area: "消防泵房门口", online: true, streamStatus: "波动", lastCapture: "09:10", riskLevel: "medium" },
  { id: "CAM-05", zoneId: "ZONE-EXIT", area: "出站通廊北段", online: true, streamStatus: "流畅", lastCapture: "09:14", riskLevel: "low" },
];
