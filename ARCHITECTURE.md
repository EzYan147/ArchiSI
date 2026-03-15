# 系统架构说明

## 1. 总体原则

- 前端先保证高保真工作台体验
- 数据层从第一天起按真实系统边界组织
- 后端先做模块化单体，再按需要拆服务
- 文件资源与业务元数据解耦
- 实时、权限与对象存储能力提前预留边界

## 2. 总体架构

```text
Web SPA
  -> BFF / API Gateway
    -> Auth Module
    -> Station Module
    -> Overview Module
    -> Zone / Asset Module
    -> Document Module
    -> Model Module
    -> Device Module
    -> Alert Module
    -> WorkOrder Module
    -> Energy Module
    -> Mobile Inspection Module
    -> CIM Module
    -> Realtime Module

Storage
  -> PostgreSQL
  -> Redis
  -> Object Storage (OSS / S3)
  -> Optional TSDB
```

## 3. 前端分层

```text
pages
  -> modules
    -> services
      -> adapters
        -> api
```

- `pages`：页面级装配
- `modules`：业务区块
- `services`：统一业务入口
- `adapters`：`mock` 与 `http` 两套实现
- `api`：请求客户端、错误处理、数据源切换

## 4. 后端模块

```text
server
  -> app
  -> modules
    -> auth
    -> station
    -> overview
    -> zone
    -> document
    -> model
    -> device
    -> alert
    -> workorder
    -> energy
    -> mobile-inspection
    -> cim
    -> realtime
```

当前代码仓库里仍保留部分早期目录名，如 `park / building / lease / miniapp`。这些属于内部兼容层，不影响对外语义。

## 5. 关键领域边界

### 5.1 Station

负责站房摘要、维保计划、当前组织上下文。

### 5.2 Zone / Asset

负责区域、设备覆盖、资产关联和空间定位。

### 5.3 Document

负责图纸、模型、手册、报告、合同及其元数据。

### 5.4 Model

负责 3D 场景、IFC 样例、楼层和构件属性入口。

### 5.5 Device

负责设备主数据、在线状态、摄像点位和健康分。

### 5.6 Alert

负责设备事件、状态、确认与后续处置入口。

### 5.7 WorkOrder

负责工单、维保计划、责任班组与 SLA 信息。

### 5.8 Energy

负责总量、趋势、区域排行和分系统结构。

### 5.9 Mobile Inspection

负责移动巡检工具、闭环率和现场反馈。

### 5.10 Realtime

负责 WS / SSE bootstrap、频道模型和快照注入。

## 6. 文件策略

- 业务库只存文件元数据
- 文件通过对象存储提供 URL 或签名 URL
- 前端只感知稳定字段，如 `previewUrl`、`downloadUrl`、`fileKey`

## 7. 实时策略

一期先定义 bootstrap 协议，二期再补真实推送。

建议频道：

- `station:{stationId}:alerts`
- `station:{stationId}:devices`
- `station:{stationId}:work-orders`

## 8. 扩展策略

- 所有 API 使用 `/api/v1`
- 前端只消费 view model，不直连数据库字段
- 若进入二期，优先补数据库、对象存储、WebSocket 和 BIM 正式能力
