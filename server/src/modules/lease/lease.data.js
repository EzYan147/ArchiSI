export const leasesData = [
  { id: "WO-001", title: "主候车厅扶梯 E-03 停运检修", zoneId: "ZONE-HALL", impactArea: 180, scheduledAt: "2026-03-15 09:18", slaDueAt: "2026-03-15 11:00", estimatedCost: 6800, status: "处理中", category: "电扶梯", assigneeTeam: "机电一班" },
  { id: "WO-002", title: "进站安检区 AHU-02 温度异常排查", zoneId: "ZONE-SEC", impactArea: 95, scheduledAt: "2026-03-15 09:10", slaDueAt: "2026-03-15 12:00", estimatedCost: 2400, status: "待派单", category: "暖通", assigneeTeam: "暖通外协组" },
  { id: "WO-003", title: "站台层照明回路 3A 故障处理", zoneId: "ZONE-PLATFORM", impactArea: 260, scheduledAt: "2026-03-15 08:52", slaDueAt: "2026-03-15 13:00", estimatedCost: 3600, status: "待复核", category: "照明配电", assigneeTeam: "电气二班" },
  { id: "WO-004", title: "机电机房区消防泵房液位核查", zoneId: "ZONE-MEP", impactArea: 120, scheduledAt: "2026-03-15 08:20", slaDueAt: "2026-03-15 10:30", estimatedCost: 1800, status: "处理中", category: "消防给排水", assigneeTeam: "消防维保组" },
  { id: "WO-005", title: "出站通廊 CAM-12 离线恢复", zoneId: "ZONE-EXIT", impactArea: 60, scheduledAt: "2026-03-15 07:48", slaDueAt: "2026-03-15 09:30", estimatedCost: 900, status: "已关闭", category: "弱电视频", assigneeTeam: "弱电班组" },
];

export const leadsData = [
  { id: "PLAN-001", taskName: "扶梯季度保养计划", taskType: "计划维保", pointCount: 14, budget: 42000, readinessScore: 92, priorityScore: 95, recommendedZoneId: "ZONE-HALL", nextAction: "安排夜间停梯窗口并同步客流疏导预案", ownerTeam: "机电主管组" },
  { id: "PLAN-002", taskName: "消防系统月检闭环", taskType: "法定检查", pointCount: 26, budget: 18000, readinessScore: 88, priorityScore: 90, recommendedZoneId: "ZONE-MEP", nextAction: "完成泵房与联动控制器复核记录回填", ownerTeam: "消防维保组" },
  { id: "PLAN-003", taskName: "站台层夜间照明专项排查", taskType: "专项整治", pointCount: 19, budget: 12000, readinessScore: 80, priorityScore: 84, recommendedZoneId: "ZONE-PLATFORM", nextAction: "结合夜间检修天窗安排负荷测试", ownerTeam: "电气二班" },
  { id: "PLAN-004", taskName: "空调换季维保计划", taskType: "换季维保", pointCount: 11, budget: 30000, readinessScore: 86, priorityScore: 82, recommendedZoneId: "ZONE-SEC", nextAction: "补齐过滤网与阀组备件清单", ownerTeam: "暖通外协组" },
];
