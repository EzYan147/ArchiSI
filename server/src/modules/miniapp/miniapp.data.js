export const miniAppOverviewData = {
  staff: {
    activeToday: 36,
    monthlyActive: 82,
    externalUsers: 14,
    closeRate: 91,
  },
  tools: [
    { name: "扫码报修", submissions: 48, completionRate: 93 },
    { name: "巡检打卡", submissions: 126, completionRate: 96 },
    { name: "工单签收", submissions: 34, completionRate: 89 },
    { name: "到场拍照", submissions: 58, completionRate: 92 },
    { name: "闭环确认", submissions: 22, completionRate: 87 },
  ],
  fieldReports: [
    { id: "FR-001", sentiment: "negative", content: "主候车厅扶梯 E-03 现场异响明显，建议扩大检查范围。", status: "处理中" },
    { id: "FR-002", sentiment: "neutral", content: "机电机房区巡检路线二维码位置偏高，外协班组反馈不便扫码。", status: "待优化" },
    { id: "FR-003", sentiment: "positive", content: "检票闸机区巡检点位和模型定位联动准确，夜班反馈体验较好。", status: "已闭环" },
    { id: "FR-004", sentiment: "positive", content: "扫码报修单据自动带出区域和设备编码，减少了手工录入。", status: "已闭环" },
  ],
};
