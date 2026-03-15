export type HealthStatus = "stable" | "warning" | "attention";
export type AlertLevel = "critical" | "warning" | "info";
export type DeviceStreamStatus = "流畅" | "波动" | "中断";
export type RiskLevel = "low" | "medium" | "high";
export type Sentiment = "positive" | "neutral" | "negative";
export type StatusTone = "neutral" | "info" | "success" | "warning" | "critical";

export type StationSummary = {
  name: string;
  location: string;
  weather: string;
  todayWorkOrders: number;
  onDutyStaff: number;
  availabilityTarget: number;
  activeAlerts: number;
  inspectionCompletionRate: number;
  activeWorkOrders: number;
};

export type MaintenanceProgram = {
  stage: string;
  percent: number;
  summary: string;
};

export type FacilityAlert = {
  id: string;
  level: AlertLevel;
  title: string;
  source: string;
  time: string;
  status: string;
  zone: string;
};

export type ZoneAsset = {
  id: string;
  name: string;
  level: string;
  availabilityRate: number;
  issueArea: number;
  energyUse: number;
  maintenanceLoad: number;
  status: HealthStatus;
};

export type DrawingItem = {
  id: string;
  name: string;
  discipline: string;
  version: string;
  pages: number;
  updatedAt: string;
};

export type DocumentItem = {
  id: string;
  category: "图纸" | "模型" | "手册" | "报告" | "合同";
  name: string;
  version: string;
  size: string;
  status: string;
  updatedAt: string;
  previewUrl?: string;
  downloadUrl?: string;
};

export type ModelScene = {
  focusedZone: string;
  currentLevel: string;
  levels: string[];
  quickActions: string[];
  viewerStats: Array<{
    label: string;
    value: string;
  }>;
};

export type IfcSnapshot = {
  sampleFile: string;
  sampleSize: string;
  localOnly: boolean;
  capabilities: string[];
  propertyPreview: Array<{
    key: string;
    value: string;
  }>;
};

export type DeviceItem = {
  id: string;
  type: string;
  zoneId: string;
  online: boolean;
  healthScore: number;
  lastSeen: string;
};

export type CameraItem = {
  id: string;
  zoneId: string;
  area: string;
  online: boolean;
  streamStatus: DeviceStreamStatus;
  lastCapture: string;
  riskLevel: RiskLevel;
};

export type WorkOrderItem = {
  id: string;
  title: string;
  zoneId: string;
  impactArea: number;
  scheduledAt: string;
  slaDueAt: string;
  estimatedCost: number;
  status: string;
  category: string;
  assigneeTeam: string;
};

export type MaintenancePlanItem = {
  id: string;
  taskName: string;
  taskType: string;
  pointCount: number;
  budget: number;
  readinessScore: number;
  priorityScore: number;
  recommendedZoneId: string;
  nextAction: string;
  ownerTeam: string;
};

export type EnergySnapshot = {
  summary: {
    todayTotal: number;
    target: number;
    monthOnMonth: number;
    carbonReduction: number;
    peakHour: string;
  };
  trend: Array<{
    label: string;
    value: number;
  }>;
  byZone: Array<{
    label: string;
    value: number;
  }>;
  bySystem: Array<{
    label: string;
    value: number;
  }>;
};

export type MobileInspectionSnapshot = {
  staff: {
    activeToday: number;
    monthlyActive: number;
    externalUsers: number;
    closeRate: number;
  };
  tools: Array<{
    name: string;
    submissions: number;
    completionRate: number;
  }>;
  fieldReports: Array<{
    id: string;
    sentiment: Sentiment;
    content: string;
    status: string;
  }>;
};

export type CimSnapshot = {
  layers: Array<{
    id: string;
    name: string;
    active: boolean;
  }>;
  assets: Array<{
    id: string;
    type: string;
    zone: string;
    health: number;
    maintenanceDue: boolean;
    layer: string;
  }>;
  events: Array<{
    id: string;
    title: string;
    severity: AlertLevel;
    zone: string;
  }>;
};

export type SmartParkData = {
  station: StationSummary;
  maintenancePrograms: MaintenanceProgram[];
  alerts: FacilityAlert[];
  zones: ZoneAsset[];
  drawings: DrawingItem[];
  documents: DocumentItem[];
  scene: ModelScene;
  ifc: IfcSnapshot;
  devices: DeviceItem[];
  cameras: CameraItem[];
  workOrders: WorkOrderItem[];
  maintenancePlans: MaintenancePlanItem[];
  energy: EnergySnapshot;
  mobileInspection: MobileInspectionSnapshot;
  cim: CimSnapshot;
};

export type OverviewMetricCard = {
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "accent" | "warning";
};

export type OverviewOperationItem = {
  id: string;
  title: string;
  detail: string;
  tone: "info" | "warning" | "critical" | "success";
};

export type OverviewZoneInsight = ZoneAsset & {
  highlight: string;
};

export type OverviewSnapshot = {
  station: StationSummary;
  metrics: OverviewMetricCard[];
  alertStats: {
    critical: number;
    warning: number;
    info: number;
  };
  recentAlerts: FacilityAlert[];
  criticalAlerts: FacilityAlert[];
  maintenancePrograms: MaintenanceProgram[];
  zones: OverviewZoneInsight[];
  zoneLeader: OverviewZoneInsight;
  attentionZone: OverviewZoneInsight;
  energy: EnergySnapshot;
  operations: OverviewOperationItem[];
  quickActions: string[];
};

export type AlertWorkbenchSnapshot = {
  stats: {
    total: number;
    critical: number;
    warning: number;
    info: number;
    open: number;
    processing: number;
    resolved: number;
  };
  alerts: FacilityAlert[];
  highlightedAlert: FacilityAlert | null;
  responseSuggestions: string[];
};

export type BuildingWorkbenchZone = ZoneAsset & {
  onlineDeviceCount: number;
  deviceCount: number;
  cameraCount: number;
  energyRank: number;
  suggestedLevels: string[];
  summary: string;
};

export type BuildingWorkbenchSnapshot = {
  zones: BuildingWorkbenchZone[];
  selectedZone: BuildingWorkbenchZone | null;
  energyByZone: Array<{
    label: string;
    value: number;
  }>;
};

export type DocumentCategorySummary = {
  category: DocumentItem["category"];
  count: number;
  latestVersion: string;
  latestUpdateAt: string;
};

export type DocumentWorkbenchSnapshot = {
  documents: DocumentItem[];
  categories: DocumentCategorySummary[];
  highlightedDocument: DocumentItem | null;
  highlightedDrawing: DrawingItem | null;
  latestDocuments: DocumentItem[];
  reviewQueue: DocumentItem[];
  publishedCount: number;
};

export type DrawingWorkbenchSnapshot = {
  drawings: DrawingItem[];
  selectedDrawing: DrawingItem | null;
  pageLabels: string[];
  toolset: string[];
  checklist: string[];
};

export type SceneWorkbenchSnapshot = {
  scene: ModelScene;
  focusedZone: ZoneAsset | null;
  levelHighlights: Array<{
    level: string;
    area: string;
    utilization: number;
  }>;
  layers: Array<{
    id: string;
    name: string;
    active: boolean;
  }>;
  renderModes: string[];
  watchItems: string[];
  sceneHealth: Array<{
    label: string;
    value: string;
  }>;
};

export type IfcWorkbenchSnapshot = {
  ifc: IfcSnapshot;
  parseSteps: Array<{
    title: string;
    status: "done" | "active" | "todo";
    detail: string;
  }>;
  propertyGroups: Array<{
    name: string;
    items: Array<{
      key: string;
      value: string;
    }>;
  }>;
  nextActions: string[];
};

export type MonitorPriorityCamera = CameraItem & {
  zoneName: string;
  zoneLevel: string;
  tone: StatusTone;
  suggestedAction: string;
};

export type MonitorDeviceFocus = DeviceItem & {
  zoneName: string;
  tone: StatusTone;
  suggestedAction: string;
};

export type MonitorZoneSignal = ZoneAsset & {
  zoneCode: string;
  onlineDevices: number;
  totalDevices: number;
  onlineCameras: number;
  totalCameras: number;
  alertCount: number;
  alertLevel: AlertLevel | null;
  watchSummary: string;
};

export type MonitorWorkbenchSnapshot = {
  summary: OverviewMetricCard[];
  priorityCameras: MonitorPriorityCamera[];
  deviceFocusList: MonitorDeviceFocus[];
  zoneSignals: MonitorZoneSignal[];
  streamBuckets: Array<{
    label: string;
    value: number;
  }>;
  responsePlaybook: string[];
};

export type WorkOrderSummaryMetric = OverviewMetricCard;

export type WorkOrderWorkbenchOrder = WorkOrderItem & {
  zoneName: string;
  zoneLevel: string;
  tone: StatusTone;
  costPerArea: number;
  nextMilestone: string;
};

export type WorkOrderWorkbenchPlan = MaintenancePlanItem & {
  zoneName: string;
  zoneLevel: string;
  tone: StatusTone;
  recommendation: string;
};

export type WorkOrderZoneOpportunity = ZoneAsset & {
  zoneCode: string;
  matchedPlanCount: number;
  topTaskNames: string[];
  recommendedAction: string;
  workloadScore: number;
};

export type WorkOrderWorkbenchSnapshot = {
  summary: WorkOrderSummaryMetric[];
  focusedWorkOrder: WorkOrderWorkbenchOrder | null;
  workOrderTable: WorkOrderWorkbenchOrder[];
  planBoard: WorkOrderWorkbenchPlan[];
  zoneOpportunities: WorkOrderZoneOpportunity[];
  taskMix: Array<{
    label: string;
    value: number;
  }>;
  followUps: string[];
};

export type EnergyFocusZone = ZoneAsset & {
  zoneCode: string;
  consumption: number;
  share: number;
  rank: number;
  tone: StatusTone;
  suggestedAction: string;
};

export type EnergySystemSignal = {
  label: string;
  value: number;
  tone: StatusTone;
  suggestedAction: string;
};

export type EnergyWorkbenchSnapshot = {
  summary: OverviewMetricCard[];
  targetProgress: number;
  targetGap: number;
  trend: Array<{
    label: string;
    value: number;
  }>;
  trendInsights: Array<{
    label: string;
    value: string;
    hint: string;
  }>;
  focusedZone: EnergyFocusZone | null;
  zoneBoard: EnergyFocusZone[];
  systemSignals: EnergySystemSignal[];
  optimizationActions: string[];
};

export type MobileInspectionSummaryMetric = OverviewMetricCard;

export type MobileInspectionToolSignal = {
  name: string;
  submissions: number;
  completionRate: number;
  tone: StatusTone;
  suggestedAction: string;
};

export type MobileInspectionFieldReportSignal = {
  id: string;
  sentiment: Sentiment;
  content: string;
  status: string;
  tone: StatusTone;
};

export type MobileInspectionWorkbenchSnapshot = {
  summary: MobileInspectionSummaryMetric[];
  focusTool: MobileInspectionToolSignal | null;
  toolBoard: MobileInspectionToolSignal[];
  fieldReportBoard: MobileInspectionFieldReportSignal[];
  sentimentMix: Array<{
    label: string;
    value: number;
  }>;
  nextActions: string[];
};

export type CimLayerSignal = {
  id: string;
  name: string;
  active: boolean;
  assetCount: number;
};

export type CimAssetSignal = {
  id: string;
  type: string;
  zone: string;
  health: number;
  maintenanceDue: boolean;
  layer: string;
  tone: StatusTone;
  suggestedAction: string;
};

export type CimEventSignal = {
  id: string;
  title: string;
  severity: AlertLevel;
  zone: string;
  tone: StatusTone;
  suggestedAction: string;
};

export type CimWorkbenchSnapshot = {
  summary: OverviewMetricCard[];
  layers: CimLayerSignal[];
  focusAsset: CimAssetSignal | null;
  assetBoard: CimAssetSignal[];
  eventBoard: CimEventSignal[];
  nextActions: string[];
};

export type AuthSession = {
  token: string;
  expiresAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    title: string;
  };
  roles: string[];
  permissions: string[];
  currentStation: {
    id: string;
    name: string;
    scope: string;
  };
};

export type RealtimeBootstrap = {
  wsUrl: string;
  heartbeatInterval: number;
  channels: string[];
  snapshot: {
    alerts: Array<{
      id: string;
      level: AlertLevel;
      title: string;
      status: string;
    }>;
    deviceStatus: Array<{
      id: string;
      online: boolean;
      healthScore: number;
    }>;
    workOrders: Array<{
      id: string;
      title: string;
      status: string;
    }>;
  };
};

export type ParkSummary = StationSummary;
export type DeliveryStage = MaintenanceProgram;
export type AlertItem = FacilityAlert;
export type BuildingItem = ZoneAsset;
export type LeaseItem = WorkOrderItem;
export type LeadItem = MaintenancePlanItem;
export type MiniAppSnapshot = MobileInspectionSnapshot;
export type OverviewBuildingInsight = OverviewZoneInsight;
export type LeaseSummaryMetric = WorkOrderSummaryMetric;
export type LeaseWorkbenchLease = WorkOrderWorkbenchOrder;
export type LeaseWorkbenchLead = WorkOrderWorkbenchPlan;
export type LeaseBuildingOpportunity = WorkOrderZoneOpportunity;
export type LeaseWorkbenchSnapshot = WorkOrderWorkbenchSnapshot;
export type MiniAppSummaryMetric = MobileInspectionSummaryMetric;
export type MiniAppServiceSignal = MobileInspectionToolSignal;
export type MiniAppFeedbackSignal = MobileInspectionFieldReportSignal;
export type MiniAppWorkbenchSnapshot = MobileInspectionWorkbenchSnapshot;
