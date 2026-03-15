# 武汉站站房物业版数据字典

## 1. 文档目的

本字典用于将当前 `ArchSI Smart Park Replica` 项目，从“智慧园区演示应用”重映射为：

`武汉站站房物业、设备维保与工单管理平台`

本次定义只覆盖以下业务范围：

- 站房物业管理
- 设备台账与设备状态
- 告警事件
- 检修工单
- 巡检任务
- 维保计划
- 资料与图纸管理
- BIM / IFC / CIM 空间资产管理
- 能耗管理

明确不覆盖：

- 列车调度
- 行车指挥
- 旅客运输组织
- 车辆运用与股道调度

说明：

- 下文中的“武汉站”数据均为演示建模建议值，不代表真实生产台账。
- 一期可以先复用现有字段结构，只替换语义与样例数据。
- 二期再逐步把不合适的字段正式重命名。

## 2. 整体业务重映射

| 当前语义 | 武汉站物业版语义 | 说明 |
| --- | --- | --- |
| park | station / station_facility | 当前“园区”整体改成“站房设施整体” |
| building | functional_zone | 当前“楼宇”改成“功能区 / 区域资产” |
| deliveryProgress | maintenance_program | 当前“交付进度”改成“维保/整改计划进度” |
| alert | equipment_alert | 当前“告警”改成“设备/设施事件” |
| device | facility_device | 当前“设备”保留，改成站房设施设备 |
| camera | maintenance_camera | 当前“摄像头”改成运维相关监控点位 |
| lease | work_order | 当前“租赁”模块必须改成“工单” |
| lead | maintenance_plan / inspection_task | 当前“招商线索”改成“维保计划/巡检任务” |
| miniapp | mobile_inspection | 当前“小程序”改成“移动巡检/移动工单” |
| cim | station_space_asset | 当前 CIM 改成站房空间资产态势 |

## 3. 站房主数据建议

### 3.1 站房基础信息

| 字段 | 建议值 |
| --- | --- |
| `stationId` | `WHZ-STATION` |
| `stationName` | `武汉站站房` |
| `platformName` | `武汉站站房物业运维平台` |
| `location` | `湖北武汉 · 武汉站站房区域` |
| `managerOrg` | `武汉站站房运营团队` |
| `serviceScope` | `站房物业、设施设备、维保工单、巡检、能耗、资料管理` |

### 3.2 功能区建议

当前项目里的 `BuildingItem` 建议映射为以下区域：

| 区域 ID | 区域名称 | 建议说明 |
| --- | --- | --- |
| `ZONE-MAIN-HALL` | 主候车厅 | 人流集中，照明、空调、电扶梯重点区域 |
| `ZONE-SECURITY` | 进站安检区 | 安检设备、闸机、视频监控高密度区域 |
| `ZONE-CHECKIN` | 检票闸机区 | 检票闸机、引导屏、广播终端重点区域 |
| `ZONE-PLATFORM-EQP` | 站台层设备区 | 站台相关机电设备和附属设施 |
| `ZONE-EXIT` | 出站通廊 | 照明、视频、导向、排水重点区域 |
| `ZONE-MEP` | 机电设备机房区 | 配电、暖通、给排水、消防重点区域 |
| `ZONE-CONNECTOR` | 东西联系通道 | 照明、扶梯、监控重点区域 |
| `ZONE-PARKING` | 配套停车与接驳区 | 可选，若纳入物业范围可接入 |

### 3.3 层级建议

当前项目里的 `scene.floors` 建议映射为：

| 层级 ID | 层级名称 |
| --- | --- |
| `B1` | 设备层 / 机房层 |
| `1F` | 出站层 |
| `2F` | 进站层 |
| `3F` | 候车层 |
| `PLATFORM` | 站台层 |
| `ROOF` | 屋面与设备平台 |

## 4. 顶层数据块替换建议

### 4.1 `park` -> `station`

当前类型：`ParkSummary`

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `name` | 平台名称 | `武汉站站房物业运维平台` |
| `location` | 站房位置 | `湖北武汉 · 武汉站站房区域` |
| `weather` | 天气 | `多云 24°C` |
| `todayVisitors` | 今日新增工单数 | `46` |
| `onlineUsers` | 当前在岗人员/班组数 | `32` |
| `occupancyTarget` | 设备可用率目标 | `98` |
| `activeAlerts` | 活动设备告警数 | `7` |
| `parkingUsage` | 巡检完成率 | `84` |
| `serviceTickets` | 处理中工单数 | `19` |

建议二期正式改名：

- `todayVisitors` -> `todayWorkOrders`
- `onlineUsers` -> `onDutyStaff`
- `occupancyTarget` -> `availabilityTarget`
- `parkingUsage` -> `inspectionCompletionRate`
- `serviceTickets` -> `activeWorkOrders`

### 4.2 `deliveryProgress` -> `maintenanceProgramProgress`

当前类型：`DeliveryStage`

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `stage` | 维保/整改专项名称 | `扶梯季度保养` |
| `percent` | 当前完成率 | `76` |
| `summary` | 当前进展说明 | `已完成 12 台，剩余 4 台夜间窗口施工` |

建议的样例计划：

- 扶梯季度保养
- 空调换季维保
- 消防系统月检
- 站房照明节能改造
- 屋面渗漏整改

### 4.3 `alerts` -> `equipmentAlerts`

当前类型：`AlertItem`

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `id` | 告警编号 | `ALT-WHZ-001` |
| `level` | 告警等级 | `critical` |
| `title` | 告警标题 | `主候车厅扶梯 E-03 停运` |
| `source` | 告警来源系统 | `扶梯监控系统` |
| `time` | 发生时间 | `09:12` |
| `status` | 处置状态 | `处理中` |
| `zone` | 所属区域 | `主候车厅` |

建议样例告警：

- 主候车厅扶梯 E-03 停运
- 进站层空调机组 AHU-02 温度异常
- 机电机房低压配电柜回路告警
- 消防泵房液位异常
- 出站通廊照明回路故障
- 安检区视频终端离线

### 4.4 `buildings` -> `functionalZones`

当前类型：`BuildingItem`

说明：

- 一期先复用结构。
- 二期应把“楼宇”字段正式改成“区域资产”模型。

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `id` | 区域 ID | `ZONE-MAIN-HALL` |
| `name` | 区域名称 | `主候车厅` |
| `zone` | 楼层/片区 | `3F` |
| `occupancyRate` | 区域设备可用率 | `97` |
| `vacantArea` | 问题影响面积或待整改面积 | `120` |
| `energyUse` | 区域当日能耗 | `1680` |
| `rentAvg` | 临时改为月维保成本指数 | `5.6` |
| `status` | 区域健康状态 | `warning` |

建议区域样例：

- 主候车厅
- 进站安检区
- 检票闸机区
- 站台层设备区
- 出站通廊
- 机电设备机房区

### 4.5 `drawings` -> `stationDrawings`

当前类型：`DrawingItem`

建议样例图纸：

| 图纸 ID | 图纸名称 | 专业 | 版本 |
| --- | --- | --- | --- |
| `DRW-WHZ-001` | 武汉站站房总平面图 | 建筑 | `V3.1` |
| `DRW-WHZ-002` | 暖通系统图 | 暖通 | `V2.4` |
| `DRW-WHZ-003` | 给排水系统图 | 给排水 | `V2.0` |
| `DRW-WHZ-004` | 低压配电系统图 | 强电 | `V2.8` |
| `DRW-WHZ-005` | 消防分区图 | 消防 | `V1.9` |
| `DRW-WHZ-006` | 扶梯与垂直交通布置图 | 机电 | `V2.2` |

### 4.6 `documents` -> `maintenanceDocuments`

当前类型：`DocumentItem`

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `id` | 文档编号 | `DOC-WHZ-001` |
| `category` | 文档类别 | `报告` |
| `name` | 文档名称 | `扶梯维保手册` |
| `version` | 版本 | `V1.2` |
| `size` | 文件大小 | `8.4 MB` |
| `status` | 文档状态 | `已发布` |
| `updatedAt` | 更新时间 | `2026-03-10` |

建议文档分类内容：

- 图纸：竣工图、系统图、分区图
- 模型：BIM 模型、IFC 模型
- 合同：维保合同、外包服务协议
- 报告：年检报告、整改报告、月度维保报告、巡检报告

建议补充资料名称：

- 配电室巡检 SOP
- 空调机组说明书
- 消防泵组保养标准
- 屋面防水整改报告
- 年度设备体检报告

### 4.7 `scene` -> `stationBimScene`

当前类型：`ModelScene`

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `focusedBuilding` | 当前聚焦区域 | `主候车厅` |
| `currentFloor` | 当前楼层 | `3F 候车层` |
| `floors` | 站房层级 | `B1/1F/2F/3F/PLATFORM/ROOF` |
| `quickActions` | 快捷动作 | `定位设备`、`查看工单`、`查看告警`、`查看属性` |
| `viewerStats` | 场景指标 | `设备数`、`活动工单`、`活动告警` |

### 4.8 `ifc` -> `stationIfcSnapshot`

当前类型：`IfcSnapshot`

建议替换为：

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `sampleFile` | IFC 样例文件 | `wuhan-station-main.ifc` |
| `sampleSize` | 文件大小 | `86.2 MB` |
| `localOnly` | 是否本地解析 | `true` |
| `capabilities` | 解析能力 | `本地导入 / 构件拾取 / 属性查看 / 楼层聚焦 / 剖切` |
| `propertyPreview` | 构件属性样例 | `扶梯 / 风机盘管 / 桥架 / 配电箱 / 消火栓箱` |

### 4.9 `devices` -> `facilityDevices`

当前类型：`DeviceItem`

建议设备类型样例：

- 自动扶梯
- 直梯
- 空调机组
- 新风机组
- 配电柜
- UPS
- 给排水泵
- 消防泵
- 广播终端
- 引导屏
- 视频摄像机
- 检票/通行闸机

建议字段样例：

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `id` | 设备编码 | `EQP-ESC-003` |
| `type` | 设备类型 | `自动扶梯` |
| `buildingId` | 所属区域 | `ZONE-MAIN-HALL` |
| `online` | 是否在线/可监测 | `true` |
| `healthScore` | 健康评分 | `82` |
| `lastSeen` | 最新状态上报时间 | `09:13` |

### 4.10 `cameras` -> `maintenanceCameras`

当前类型：`CameraItem`

建议运维重点视频点位：

- 主候车厅
- 安检通道
- 扶梯口
- 配电室门口
- 冷机房
- 消防泵房
- 出站口

字段映射建议：

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `id` | 视频点位编号 | `CAM-MH-01` |
| `buildingId` | 所属区域 | `ZONE-MAIN-HALL` |
| `area` | 点位名称 | `主候车厅扶梯口` |
| `online` | 在线状态 | `true` |
| `streamStatus` | 画面状态 | `流畅` |
| `lastCapture` | 最近画面时间 | `09:14` |
| `riskLevel` | 运维风险等级 | `低/中/高` |

### 4.11 `leases` -> `workOrders`

当前类型：`LeaseItem`

说明：

- 这是当前项目里最需要重新定义的类型。
- 一期可临时借用字段。
- 二期建议正式改成 `WorkOrderItem`。

临时映射关系：

| 当前字段 | 工单版含义 | 示例值 |
| --- | --- | --- |
| `id` | 工单号 | `WO-WHZ-20260315-001` |
| `tenantName` | 工单标题或设备名称 | `主候车厅扶梯 E-03 停运检修` |
| `buildingId` | 所属区域 | `ZONE-MAIN-HALL` |
| `area` | 影响面积/影响点位数 | `180` |
| `startDate` | 派单时间 | `2026-03-15 09:12` |
| `endDate` | 要求完成时间 | `2026-03-15 12:00` |
| `monthlyRent` | 预估维修费用 | `2800` |
| `status` | 工单状态 | `处理中` |
| `industry` | 工单类别 | `电扶梯` |

建议工单类型：

- 电扶梯故障工单
- 直梯故障工单
- 暖通故障工单
- 配电异常工单
- 照明维修工单
- 给排水维修工单
- 消防整改工单
- 保养工单

### 4.12 `leads` -> `maintenancePlans` / `inspectionTasks`

当前类型：`LeadItem`

说明：

- 当前“线索”语义不再适用。
- 建议改成维保计划或巡检任务。

临时映射关系：

| 当前字段 | 维保计划版含义 | 示例值 |
| --- | --- | --- |
| `id` | 任务编号 | `MP-WHZ-001` |
| `company` | 计划名称或执行单位 | `扶梯季度保养计划` |
| `interestType` | 作业类型 | `季度保养` |
| `desiredArea` | 覆盖面积/点位数 | `16` |
| `budget` | 预算金额 | `68000` |
| `fitScore` | 资源匹配度 | `92` |
| `leadScore` | 优先级 | `95` |
| `recommendedBuildingId` | 执行区域 | `ZONE-MAIN-HALL` |
| `nextAction` | 下一步动作 | `安排夜间停梯窗口施工` |

建议计划样例：

- 扶梯季度保养计划
- 消防月检计划
- 空调换季保养计划
- 夜间照明专项排查
- 配电系统年度检修

### 4.13 `energy` -> `stationEnergy`

当前类型：`EnergySnapshot`

建议分项：

- 空调
- 照明
- 电扶梯 / 直梯
- 给排水
- 弱电机房
- 其他公用设备

字段映射：

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `summary.todayTotal` | 今日总能耗 | `25480` |
| `summary.target` | 今日目标能耗 | `26800` |
| `summary.monthOnMonth` | 环比 | `-3.8` |
| `summary.carbonReduction` | 碳减排估算 | `18.6` |
| `summary.peakHour` | 峰值时段 | `14:00-15:00` |
| `trend` | 近 7 日能耗走势 | 按日展示 |
| `byBuilding` | 按区域能耗 | 主候车厅、安检区、机房区等 |
| `bySystem` | 按系统能耗 | 空调、照明、电扶梯等 |

### 4.14 `miniApp` -> `mobileInspection`

当前类型：`MiniAppSnapshot`

说明：

- 不再是旅客服务。
- 改成内部移动巡检与工单应用。

字段映射：

| 当前字段 | 武汉站物业版含义 | 示例值 |
| --- | --- | --- |
| `users.dau` | 今日活跃巡检人员 | `24` |
| `users.mau` | 月活运维人员 | `86` |
| `users.newUsers` | 本月新增外协账号 | `6` |
| `users.serviceCompletionRate` | 移动工单闭环率 | `91` |
| `services` | 功能项 | 巡检打卡、扫码报修、工单签收、到场拍照、回填闭环 |
| `feedback` | 现场上报与处理反馈 | 漏水、异响、异味、照明闪断等 |

建议 `services` 内容：

- 巡检打卡
- 扫码报修
- 工单签收
- 到场拍照
- 维保回填
- 闭环确认

### 4.15 `cim` -> `stationSpaceAssets`

当前类型：`CimSnapshot`

建议图层：

- 建筑空间
- 机电设备
- 消防设施
- 视频监控
- 配电系统
- 给排水系统
- 工单热区

字段映射：

| 当前字段 | 武汉站物业版含义 |
| --- | --- |
| `layers` | 空间图层 |
| `assets` | 站房资产 |
| `events` | 与空间关联的设备事件/工单事件 |

建议事件样例：

- 主候车厅扶梯停运
- 安检区摄像机离线
- 冷机房维保作业中
- 配电室巡检完成

### 4.16 `auth` -> `stationOpsAuth`

当前类型：`AuthSession`

建议角色：

- 站房物业经理
- 机电主管
- 维保工程师
- 巡检员
- 外协班组长
- 视频值守人员

建议权限：

- `station.overview.read`
- `asset.read`
- `alert.read`
- `alert.ack`
- `workorder.read`
- `workorder.dispatch`
- `workorder.close`
- `inspection.read`
- `inspection.execute`
- `document.read`
- `model.read`
- `energy.read`

### 4.17 `realtime` -> `stationRealtimeBootstrap`

当前类型：`RealtimeBootstrap`

建议频道：

- `station:wuhan_station:alerts`
- `station:wuhan_station:devices`
- `station:wuhan_station:workorders`
- `station:wuhan_station:energy`

建议快照内容：

- 活动告警
- 离线设备
- 高优工单
- 关键能耗异常点

## 5. 站房物业版枚举字典

### 5.1 告警等级

| 值 | 含义 |
| --- | --- |
| `critical` | 影响安全、核心设备中断或大面积服务受影响 |
| `warning` | 设备异常、风险升高、需要尽快处置 |
| `info` | 提醒、恢复、状态变化 |

### 5.2 工单状态

建议统一：

- `待派单`
- `已派单`
- `处理中`
- `待复核`
- `已关闭`
- `已挂起`

### 5.3 巡检结果

建议统一：

- `正常`
- `异常`
- `需整改`
- `已复查`

### 5.4 设备健康状态

建议统一：

- `stable`
- `warning`
- `attention`

### 5.5 设备系统分类

建议统一：

- 暖通
- 强电
- 给排水
- 消防
- 电扶梯
- 弱电
- 广播信息
- 视频监控

## 6. 页面级示例数据建议

### 6.1 Dashboard 指标建议

- 今日新增工单：46
- 处理中工单：19
- 超时工单：4
- 活动告警：7
- 设备总数：1286
- 设备可用率：97.6%
- 巡检完成率：84%
- 今日总能耗：25480 kWh

### 6.2 Alerts 页面建议

- Critical：2
- Warning：3
- Info：2
- 焦点事件：主候车厅扶梯 E-03 停运

### 6.3 WorkOrder 页面建议

当前应由原 `Lease` 页面承接，建议展示：

- 今日新增工单
- 处理中工单
- 超时工单
- 焦点工单
- 维保计划队列
- 外协班组负荷
- SLA 达成率

### 6.4 Mobile Inspection 页面建议

当前应由原 `MiniApp` 页面承接，建议展示：

- 巡检人员活跃数
- 今日巡检路线数
- 已打卡点位数
- 待复查项
- 现场照片回传数

## 7. 一期与二期边界建议

### 7.1 一期只换数据与文案即可落地的模块

- Dashboard
- Alerts
- Scene3D
- IFC
- Drawings
- Documents
- Monitor
- Energy
- CIM

### 7.2 一期需要明显重定义但仍可先借用现有结构的模块

- Buildings -> 区域资产
- Lease -> 工单与维保
- Miniapp -> 移动巡检

### 7.3 二期建议正式重命名的类型

- `ParkSummary` -> `StationSummary`
- `BuildingItem` -> `ZoneAssetItem`
- `LeaseItem` -> `WorkOrderItem`
- `LeadItem` -> `MaintenancePlanItem`
- `MiniAppSnapshot` -> `MobileInspectionSnapshot`

## 8. 推荐的首批样例数据包

如果要快速把演示站切成武汉站物业版，建议先准备这 8 组样例数据：

1. 6 个功能区
2. 12 类设备、至少 40 条设备台账
3. 8 条活动告警
4. 20 条工单
5. 8 条维保计划 / 巡检任务
6. 12 份图纸与资料
7. 7 天能耗趋势
8. 1 份站房 BIM / IFC 演示模型元数据

## 9. 当前落地建议

如果下一步继续推进实现，建议顺序是：

1. 先统一全局命名和页面文案
2. 再替换 `park / alert / building / device / energy / document / scene / ifc / cim`
3. 然后把 `lease` 模块整体替换为 `workorder`
4. 最后把 `miniapp` 模块替换为 `mobile inspection`

---

文档日期：`2026-03-15`
适用阶段：一期场景重定义 / 二期数据建模准备
