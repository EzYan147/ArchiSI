# API 契约

## 1. 设计原则

- 统一前缀：`/api/v1`
- 前端只消费页面视图模型
- 列表接口统一 `items + page + pageSize + total`
- 详情接口统一 `data`
- 写接口优先返回更新后的对象

## 2. 鉴权约定

- Header：`Authorization: Bearer <token>`
- Header：`X-Station-Id: <stationId>` 可选

一期可先使用 mock token 或固定会话。

## 3. 当前接口

### 3.1 会话与基础

- `GET /api/v1/me`
- `GET /api/v1/realtime/bootstrap?stationId=station_wuhan`
- `GET /api/v1/station/summary`
- `GET /api/v1/station/maintenance-programs`

### 3.2 总览

- `GET /api/v1/overview`

### 3.3 区域资产

- `GET /api/v1/zones`
- `GET /api/v1/zones/{zoneId}`

### 3.4 告警

- `GET /api/v1/alerts?level=&status=&page=`
- `POST /api/v1/alerts/{alertId}/ack`

### 3.5 文档与图纸

- `GET /api/v1/documents?category=&status=&page=`
- `GET /api/v1/drawings?discipline=&page=`

### 3.6 模型

- `GET /api/v1/models`
- `GET /api/v1/models/scene`
- `GET /api/v1/models/ifc`
- `GET /api/v1/models/{id}`
- `GET /api/v1/models/{id}/floors`

### 3.7 设备与监控

- `GET /api/v1/devices?zoneId=&online=`
- `GET /api/v1/cameras?zoneId=`

### 3.8 工单与维保

- `GET /api/v1/work-orders?status=`
- `GET /api/v1/maintenance-plans`

### 3.9 能耗

- `GET /api/v1/energy/overview?date=`
- `GET /api/v1/energy/trend?range=7d`

### 3.10 移动巡检

- `GET /api/v1/mobile-inspection/overview?range=7d`

### 3.11 CIM

- `GET /api/v1/cim`

## 4. 响应结构

详情接口：

```json
{
  "data": {}
}
```

列表接口：

```json
{
  "items": [],
  "page": 1,
  "pageSize": 20,
  "total": 0
}
```

错误结构：

```json
{
  "error": {
    "code": "ALERT_NOT_FOUND",
    "message": "Alert not found",
    "details": null,
    "requestId": "req_xxx"
  }
}
```

## 5. 关键 view model 草案

### 5.1 StationSummaryVM

```ts
type StationSummaryVM = {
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
```

### 5.2 ZoneListItemVM

```ts
type ZoneListItemVM = {
  id: string;
  name: string;
  level: string;
  availabilityRate: number;
  issueArea: number;
  energyUse: number;
  maintenanceLoad: number;
  status: "stable" | "warning" | "attention";
};
```

### 5.3 WorkOrderItemVM

```ts
type WorkOrderItemVM = {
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
```

### 5.4 RealtimeBootstrapVM

```ts
type RealtimeBootstrapVM = {
  wsUrl: string;
  heartbeatInterval: number;
  channels: string[];
  snapshot: {
    alerts: Array<{
      id: string;
      level: "critical" | "warning" | "info";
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
```

## 6. 版本规则

- 新增字段优先保持向后兼容
- 删除字段必须先更新 `DECISIONS.md`
- 跨模块字段变更必须同步更新前端 mock 与后端内存接口
