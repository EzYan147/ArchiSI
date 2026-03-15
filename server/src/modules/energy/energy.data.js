export const energyOverviewData = {
  summary: {
    todayTotal: 8820,
    target: 9300,
    monthOnMonth: -4.6,
    carbonReduction: 11.8,
    peakHour: "13:00-14:00",
  },
  trend: [
    { label: "Mon", value: 8540 },
    { label: "Tue", value: 8720 },
    { label: "Wed", value: 8610 },
    { label: "Thu", value: 9050 },
    { label: "Fri", value: 8820 },
    { label: "Sat", value: 8240 },
    { label: "Sun", value: 8060 },
  ],
  byZone: [
    { label: "主候车厅", value: 1980 },
    { label: "机电机房区", value: 1760 },
    { label: "站台层设备区", value: 1640 },
    { label: "进站安检区", value: 1320 },
    { label: "检票闸机区", value: 1180 },
    { label: "出站通廊", value: 940 },
  ],
  bySystem: [
    { label: "空调", value: 39 },
    { label: "照明", value: 24 },
    { label: "电扶梯 / 直梯", value: 18 },
    { label: "给排水", value: 11 },
    { label: "弱电机房", value: 8 },
  ],
};
