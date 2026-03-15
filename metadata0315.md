# metadata0315

更新时间：2026-03-15  
适用范围：当前 `ArchSI` 项目全量元数据梳理，用于统一前端、后端与下一阶段数据库开发的数据口径。

## 1. 项目语义基线

当前项目的统一业务定义为：

`武汉站站房物业、设备维保与工单管理平台`

当前明确包含：

- 站房物业总览
- 区域资产管理
- 设备告警
- 文档与图纸
- 3D / IFC 模型
- 设备监控
- 工单与维保计划
- 能耗管理
- 移动巡检
- CIM 空间资产态势
- 登录会话与实时 bootstrap

当前明确不包含：

- 列车调度
- 旅客运输指挥
- 行车组织
- 客流运营调度大盘

## 2. 当前事实源文件

以下文件是当前项目元数据的主要事实源：

- 前端共享类型：[src/shared/types/smart-park.ts](c:/Users/GYY-07/ArchSI/src/shared/types/smart-park.ts)
- 前端环境变量样例：[.env.example](c:/Users/GYY-07/ArchSI/.env.example)
- 接口契约：[API_CONTRACT.md](c:/Users/GYY-07/ArchSI/API_CONTRACT.md)
- 数据源选择逻辑：[src/shared/api/dataSource.ts](c:/Users/GYY-07/ArchSI/src/shared/api/dataSource.ts)
- 后端响应头约定：[server/src/common/http/sendJson.js](c:/Users/GYY-07/ArchSI/server/src/common/http/sendJson.js)
- 后端总览数据：[server/src/modules/overview/overview.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/overview/overview.data.js)
- 后端区域数据：[server/src/modules/building](c:/Users/GYY-07/ArchSI/server/src/modules/building)
- 后端站房基础数据：[server/src/modules/park](c:/Users/GYY-07/ArchSI/server/src/modules/park)
- 后端告警数据：[server/src/modules/alert/alert.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/alert/alert.data.js)
- 后端文档图纸数据：[server/src/modules/document/document.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/document/document.data.js)
- 后端模型数据：[server/src/modules/model/model.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/model/model.data.js)
- 后端设备与视频数据：[server/src/modules/device/device.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/device/device.data.js)
- 后端工单与计划数据：[server/src/modules/lease/lease.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/lease/lease.data.js)
- 后端能耗数据：[server/src/modules/energy/energy.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/energy/energy.data.js)
- 后端移动巡检数据：[server/src/modules/miniapp/miniapp.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/miniapp/miniapp.data.js)
- 后端 CIM 数据：[server/src/modules/cim/cim.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/cim/cim.data.js)
- 后端认证会话数据：[server/src/modules/auth/auth.data.js](c:/Users/GYY-07/ArchSI/server/src/modules/auth/auth.data.js)
- 后端实时模块：[server/src/modules/realtime](c:/Users/GYY-07/ArchSI/server/src/modules/realtime)
- 全量模块验证脚本：[scripts/verify-all.js](c:/Users/GYY-07/ArchSI/scripts/verify-all.js)

## 3. 通用枚举与字典

| 名称 | 当前值 | 说明 |
| --- | --- | --- |
| `HealthStatus` | `stable` / `warning` / `attention` | 区域、资产健康状态 |
| `AlertLevel` | `critical` / `warning` / `info` | 告警级别 |
| `DeviceStreamStatus` | `流畅` / `波动` / `中断` | 摄像头流媒体质量 |
| `RiskLevel` | `low` / `medium` / `high` | 监控点位风险等级 |
| `Sentiment` | `positive` / `neutral` / `negative` | 巡检反馈情绪 |
| `StatusTone` | `neutral` / `info` / `success` / `warning` / `critical` | 前端视觉状态色，不建议直接落业务表 |
| `DocumentCategory` | `图纸` / `模型` / `手册` / `报告` / `合同` | 文档分类 |

推荐数据库层增加独立字典表或枚举约束的字段：

- `alert_level`
- `health_status`
- `camera_stream_status`
- `risk_level`
- `document_category`
- `work_order_status`
- `alert_status`
- `field_report_status`

## 4. 当前样本规模统计

当前项目以 mock + 内存接口形式维护的样本规模如下：

| 数据域 | 当前规模 | 备注 |
| --- | --- | --- |
| 站房摘要 `station` | 1 | 单站演示，武汉站 |
| 维保计划 `maintenancePrograms` | 4 | 总览页专项计划 |
| 告警 `alerts` | 6 | 含 `critical / warning / info` |
| 区域 `zones` | 6 | 主候车厅、安检区、检票区等 |
| 图纸 `drawings` | 4 | 建筑、暖通、电气、消防 |
| 文档 `documents` | 8 | 图纸、模型、手册、报告、合同 |
| 模型 `models` | 2 | `XKT`、`IFC` |
| 场景楼层 `scene.levels` | 5 | 进站层、候车层、站台层、出站层、夹层机房 |
| 设备 `devices` | 8 | 扶梯、空调、闸机、消防泵等 |
| 摄像头 `cameras` | 5 | 运维重点视频点位 |
| 工单 `workOrders` | 5 | 停运、异常、排查、恢复类 |
| 维保计划 `maintenancePlans` | 4 | 季度保养、月检、专项排查等 |
| 能耗趋势点 `energy.trend` | 7 | 周趋势 |
| 能耗分系统 `energy.bySystem` | 5 | 空调、照明、电扶梯/直梯、给排水、弱电机房 |
| 移动巡检工具 `mobileInspection.tools` | 5 | 扫码报修、巡检打卡等 |
| 现场反馈 `mobileInspection.fieldReports` | 4 | 正向、中性、负向样本 |
| CIM 图层 `cim.layers` | 5 | 空间、机电、消防、视频、工单热区 |
| CIM 资产 `cim.assets` | 4 | 资产空间态势样本 |
| CIM 事件 `cim.events` | 3 | 关键事件样本 |
| 权限 `auth.permissions` | 13 | 当前演示用户权限集合 |
| 实时频道 `realtime.channels` | 3 | `alerts / devices / work-orders` |

## 5. 核心实体元数据总表

| 实体 | 业务含义 | 当前主键 | 核心字段 | 主要关系 | 当前来源 | 推荐表名 |
| --- | --- | --- | --- | --- | --- | --- |
| `StationSummary` | 站房运营摘要 | 无独立 ID，建议补 `station_id` | `name` `location` `weather` `todayWorkOrders` `onDutyStaff` `availabilityTarget` `activeAlerts` `inspectionCompletionRate` `activeWorkOrders` | 1:n 区域、1:n 告警、1:n 工单 | `park/overview` | `station` |
| `MaintenanceProgram` | 专项维保或整治计划摘要 | 当前无稳定 ID，建议补 `program_id` | `stage` `percent` `summary` | n:1 站房 | `park/overview` | `maintenance_program` |
| `FacilityAlert` | 设备与设施告警事件 | `id` | `level` `title` `source` `time` `status` `zone` | n:1 区域，可选 n:1 设备，可选 1:1 工单 | `alert/overview` | `alert` |
| `ZoneAsset` | 站房区域资产摘要 | `id` | `name` `level` `availabilityRate` `issueArea` `energyUse` `maintenanceLoad` `status` | n:1 站房，1:n 设备，1:n 摄像头，1:n 工单 | `building/overview` | `zone` |
| `DrawingItem` | 图纸元数据 | `id` | `name` `discipline` `version` `pages` `updatedAt` | 可归属区域、文档、模型 | `document` | `drawing` |
| `DocumentItem` | 文档元数据 | `id` | `category` `name` `version` `size` `status` `updatedAt` `previewUrl` `downloadUrl` | 可关联区域、模型、设备、工单 | `document` | `document` |
| `ModelScene` | 3D 场景摘要 | 当前无独立 ID，建议补 `scene_id` | `focusedZone` `currentLevel` `levels` `quickActions` `viewerStats` | n:1 站房，可关联区域和模型 | `model` | `scene_snapshot` 或 `scene_view` |
| `IfcSnapshot` | IFC 解析摘要 | 当前无独立 ID，建议补 `ifc_model_id` | `sampleFile` `sampleSize` `localOnly` `capabilities` `propertyPreview` | 1:1 模型 | `model` | `ifc_model` |
| `DeviceItem` | 设备台账与在线状态 | `id` | `type` `zoneId` `online` `healthScore` `lastSeen` | n:1 区域，1:n 告警，1:n 工单 | `device` | `device` |
| `CameraItem` | 运维视频点位 | `id` | `zoneId` `area` `online` `streamStatus` `lastCapture` `riskLevel` | n:1 区域，可关联告警 | `device` | `camera` |
| `WorkOrderItem` | 故障/维修/整改工单 | `id` | `title` `zoneId` `impactArea` `scheduledAt` `slaDueAt` `estimatedCost` `status` `category` `assigneeTeam` | n:1 区域，可关联设备、告警、维保计划 | `lease` | `work_order` |
| `MaintenancePlanItem` | 维保计划或巡检任务 | `id` | `taskName` `taskType` `pointCount` `budget` `readinessScore` `priorityScore` `recommendedZoneId` `nextAction` `ownerTeam` | n:1 推荐区域，可生成多张工单 | `lease` | `maintenance_plan` |
| `EnergySnapshot` | 能耗视图 | 当前无独立 ID，建议按日期与区域拆 | `summary` `trend` `byZone` `bySystem` | 1:n 区域统计，1:n 系统统计 | `energy` | `energy_daily` `energy_zone_daily` `energy_system_daily` |
| `MobileInspectionSnapshot` | 移动巡检摘要 | 当前无独立 ID，建议按日期拆 | `staff` `tools` `fieldReports` | 可关联工单、区域、人员 | `miniapp` | `inspection_daily` `inspection_tool_stat` `inspection_feedback` |
| `CimSnapshot` | CIM 空间态势 | 当前无独立 ID，建议按图层/资产/事件拆 | `layers` `assets` `events` | 图层 1:n 资产，区域 1:n 资产，事件可关联工单与告警 | `cim` | `cim_layer` `cim_asset` `cim_event` |
| `AuthSession` | 登录会话 | `token` | `expiresAt` `user` `roles` `permissions` `currentStation` | n:1 用户，n:n 角色，n:n 权限 | `auth` | `auth_user` `auth_role` `auth_permission` `auth_session` |
| `RealtimeBootstrap` | 实时接入初始化 | 无独立业务 ID | `wsUrl` `heartbeatInterval` `channels` `snapshot` | 以站房为作用域 | `realtime` | `realtime_channel` `realtime_bootstrap_cache` |

## 6. 页面级聚合视图元数据

这些是前端真正消费的页面视图模型，建议后续 BFF 或聚合服务继续保持这一层，不要让页面直接拼底层表。

| 页面 / 模块 | 视图模型 | 聚合来源 |
| --- | --- | --- |
| 总览 | `OverviewSnapshot` | `station` `maintenancePrograms` `alerts` `zones` `energy` |
| 告警中心 | `AlertWorkbenchSnapshot` | `alerts` |
| 区域资产 | `BuildingWorkbenchSnapshot` | `zones` `devices` `cameras` `energy` |
| 文档中心 | `DocumentWorkbenchSnapshot` | `documents` `drawings` |
| 图纸工作台 | `DrawingWorkbenchSnapshot` | `drawings` |
| 3D 场景 | `SceneWorkbenchSnapshot` | `scene` `zones` |
| IFC 解析 | `IfcWorkbenchSnapshot` | `ifc` |
| 监控工作台 | `MonitorWorkbenchSnapshot` | `devices` `cameras` `alerts` `zones` |
| 工单与维保 | `WorkOrderWorkbenchSnapshot` | `workOrders` `maintenancePlans` `zones` |
| 能耗工作台 | `EnergyWorkbenchSnapshot` | `energy` `zones` |
| 移动巡检 | `MobileInspectionWorkbenchSnapshot` | `mobileInspection` |
| CIM | `CimWorkbenchSnapshot` | `cim` |

## 7. 当前接口到元数据映射

| 接口 | 主要输出实体 / 视图 |
| --- | --- |
| `GET /api/v1/me` | `AuthSession` |
| `GET /api/v1/realtime/bootstrap?stationId=station_wuhan` | `RealtimeBootstrap` |
| `GET /api/v1/station/summary` | `StationSummary` |
| `GET /api/v1/station/maintenance-programs` | `MaintenanceProgram[]` |
| `GET /api/v1/overview` | `OverviewSnapshot` |
| `GET /api/v1/zones` | `ZoneAsset[]` |
| `GET /api/v1/zones/{zoneId}` | 单区域详情与关联摘要 |
| `GET /api/v1/alerts` | `FacilityAlert[]` |
| `POST /api/v1/alerts/{alertId}/ack` | 更新后的 `FacilityAlert` |
| `GET /api/v1/documents` | `DocumentItem[]` |
| `GET /api/v1/drawings` | `DrawingItem[]` |
| `GET /api/v1/models` | 模型列表 |
| `GET /api/v1/models/scene` | `ModelScene` |
| `GET /api/v1/models/ifc` | `IfcSnapshot` |
| `GET /api/v1/models/{id}` | 模型详情 |
| `GET /api/v1/models/{id}/floors` | 模型楼层信息 |
| `GET /api/v1/devices` | `DeviceItem[]` |
| `GET /api/v1/cameras` | `CameraItem[]` |
| `GET /api/v1/work-orders` | `WorkOrderItem[]` |
| `GET /api/v1/maintenance-plans` | `MaintenancePlanItem[]` |
| `GET /api/v1/energy/overview` | `EnergySnapshot` |
| `GET /api/v1/energy/trend` | `EnergySnapshot.trend` |
| `GET /api/v1/mobile-inspection/overview` | `MobileInspectionSnapshot` |
| `GET /api/v1/cim` | `CimSnapshot` |

## 8. 环境变量与数据源键

当前前端数据源选择使用全局默认 + 模块级覆盖两层策略。

### 8.1 当前环境变量

| 变量 | 当前用途 |
| --- | --- |
| `VITE_DATA_SOURCE` | 全局数据源，`mock` 或 `http` |
| `VITE_API_BASE_URL` | API 基础前缀，当前为 `/api/v1` |
| `VITE_AUTH_DATA_SOURCE` | 登录会话模块数据源 |
| `VITE_REALTIME_DATA_SOURCE` | 实时 bootstrap 模块数据源 |
| `VITE_STATION_DATA_SOURCE` | 站房基础数据模块数据源 |
| `VITE_ZONE_DATA_SOURCE` | 区域模块数据源 |
| `VITE_OVERVIEW_DATA_SOURCE` | 总览模块数据源 |
| `VITE_DOCUMENT_DATA_SOURCE` | 文档模块数据源 |
| `VITE_MODEL_DATA_SOURCE` | 模型模块数据源 |
| `VITE_ALERT_DATA_SOURCE` | 告警模块数据源 |
| `VITE_DEVICE_DATA_SOURCE` | 设备模块数据源 |
| `VITE_WORKORDER_DATA_SOURCE` | 工单与维保模块数据源 |
| `VITE_ENERGY_DATA_SOURCE` | 能耗模块数据源 |
| `VITE_MOBILE_INSPECTION_DATA_SOURCE` | 移动巡检模块数据源 |
| `VITE_CIM_DATA_SOURCE` | CIM 模块数据源 |
| `PORT` | 后端端口，当前样例为 `4000` |

### 8.2 模块级兼容别名

`src/shared/api/dataSource.ts` 中保留了以下兼容映射，供旧目录名和平滑迁移使用：

| 新语义 | 兼容旧语义 |
| --- | --- |
| `STATION` | `PARK` |
| `ZONE` | `BUILDING` |
| `WORKORDER` | `LEASE` |
| `MOBILE_INSPECTION` | `MINIAPP` |

## 9. 关键关系与数据库映射建议

推荐的核心关系如下：

- `station` 1:n `zone`
- `station` 1:n `maintenance_program`
- `zone` 1:n `device`
- `zone` 1:n `camera`
- `zone` 1:n `work_order`
- `zone` 1:n `alert`
- `zone` 1:n `energy_zone_daily`
- `zone` 1:n `cim_asset`
- `maintenance_plan` n:1 `zone`
- `work_order` n:1 `maintenance_plan` 可选
- `alert` n:1 `device` 可选
- `alert` 1:1 `work_order` 可选
- `document` n:n `zone`
- `document` n:n `device`
- `document` n:n `model`
- `model` 1:n `model_floor`
- `camera` n:1 `zone`
- `inspection_feedback` 可关联 `zone` `device` `work_order`
- `auth_user` n:n `auth_role`
- `auth_role` n:n `auth_permission`

建议二期最少建这批表：

- `station`
- `maintenance_program`
- `zone`
- `device`
- `camera`
- `alert`
- `work_order`
- `maintenance_plan`
- `document`
- `drawing`
- `document_relation`
- `model`
- `model_floor`
- `energy_daily`
- `energy_zone_daily`
- `energy_system_daily`
- `inspection_daily`
- `inspection_tool_stat`
- `inspection_feedback`
- `cim_layer`
- `cim_asset`
- `cim_event`
- `auth_user`
- `auth_role`
- `auth_permission`
- `auth_user_role`
- `auth_role_permission`
- `auth_session`

## 10. 字段统一规范建议

### 10.1 主键与外键

- 当前前后端主键均以业务字符串 ID 为主，例如 `ZONE-HALL`、`WO-001`、`ALT-001`
- 数据库可增加自增主键或 UUID，但建议保留业务编码字段并加唯一索引
- 统一外键命名：
  - `station_id`
  - `zone_id`
  - `device_id`
  - `camera_id`
  - `work_order_id`
  - `maintenance_plan_id`
  - `document_id`
  - `model_id`

### 10.2 时间字段

当前项目中同时存在以下时间格式：

- 日期：`YYYY-MM-DD`
- 本地时间：`HH:mm`
- 本地日期时间：`YYYY-MM-DD HH:mm`
- ISO 时间：`2026-03-15T20:00:00+08:00`

数据库阶段建议统一为：

- 存储：`timestamp with time zone`
- 显示：由前端或 BFF 格式化
- 额外保留：
  - `occurred_at`
  - `scheduled_at`
  - `sla_due_at`
  - `updated_at`
  - `created_at`
  - `last_seen_at`

### 10.3 数值字段

建议统一口径如下：

- `availabilityRate`、`inspectionCompletionRate`、`closeRate`：`0-100` 百分比数值
- `healthScore`：`0-100`
- `impactArea`、`issueArea`：平方米 `m²`
- `estimatedCost`、`budget`：人民币元
- `energyUse`、`todayTotal`：建议统一为 `kWh`
- `carbonReduction`：当前项目仅作展示，数据库阶段必须补充明确单位

## 11. 前后端一致性风险与注意事项

当前项目已经能稳定运行，但为了数据库阶段顺利推进，需要注意以下事项：

### 11.1 内部遗留命名仍然存在

当前仍保留部分旧命名文件和目录，仅用于兼容，不应作为数据库命名依据：

- `smart-park.ts`
- `park` 模块，实际语义为 `station`
- `building` 模块，实际语义为 `zone`
- `lease` 模块，实际语义为 `work_order / maintenance_plan`
- `miniapp` 模块，实际语义为 `mobile_inspection`

### 11.2 文本状态字段仍以自然语言为主

以下字段当前多为中文自由文本，数据库阶段应字典化：

- 告警状态
- 工单状态
- 文档状态
- 反馈状态
- 设备类型
- 计划类型

### 11.3 视图模型不应直接等于数据库表

例如：

- `OverviewSnapshot` 是聚合视图，不应建一张同名大表
- `EnergySnapshot` 应拆成汇总、分区域、分系统三类事实表
- `MobileInspectionSnapshot` 应拆成人员日统计、工具统计、现场反馈三部分

### 11.4 文件与模型资源建议独立存储

当前文档和模型包含：

- 预览地址 `previewUrl`
- 下载地址 `downloadUrl`
- 静态模型地址 `fileUrl`

数据库阶段建议只保存：

- 资源主键
- 对象存储 key
- 文件名
- 版本
- 大小
- MIME 类型
- 业务关联关系

## 12. 兼容别名清单

前端共享类型中保留了以下别名，用于现有代码平滑过渡：

| 旧名称 | 新名称 |
| --- | --- |
| `ParkSummary` | `StationSummary` |
| `DeliveryStage` | `MaintenanceProgram` |
| `AlertItem` | `FacilityAlert` |
| `BuildingItem` | `ZoneAsset` |
| `LeaseItem` | `WorkOrderItem` |
| `LeadItem` | `MaintenancePlanItem` |
| `MiniAppSnapshot` | `MobileInspectionSnapshot` |
| `OverviewBuildingInsight` | `OverviewZoneInsight` |
| `LeaseSummaryMetric` | `WorkOrderSummaryMetric` |
| `LeaseWorkbenchLease` | `WorkOrderWorkbenchOrder` |
| `LeaseWorkbenchLead` | `WorkOrderWorkbenchPlan` |
| `LeaseBuildingOpportunity` | `WorkOrderZoneOpportunity` |
| `LeaseWorkbenchSnapshot` | `WorkOrderWorkbenchSnapshot` |
| `MiniAppSummaryMetric` | `MobileInspectionSummaryMetric` |
| `MiniAppServiceSignal` | `MobileInspectionToolSignal` |
| `MiniAppFeedbackSignal` | `MobileInspectionFieldReportSignal` |
| `MiniAppWorkbenchSnapshot` | `MobileInspectionWorkbenchSnapshot` |

## 13. 当前阶段统一结论

可以将当前项目的元数据统一理解为 6 层：

1. 站房主数据：`station` `zone`
2. 设施与事件：`device` `camera` `alert`
3. 运维闭环：`work_order` `maintenance_plan` `inspection_feedback`
4. 空间与资料：`document` `drawing` `model` `ifc` `cim_asset`
5. 分析统计：`overview` `energy` `inspection_daily`
6. 身份与接入：`auth` `realtime`

后续数据库开发建议先围绕以下最小闭环建模：

- `station -> zone -> device -> alert -> work_order`
- `zone -> document / drawing / model`
- `zone -> energy_zone_daily`
- `user -> role -> permission`

这条闭环一旦建稳，前后端当前大部分页面都可以切换到真实数据库驱动，而不需要重写页面模型。
