# Wuhan Station FM Server

## 启动

在项目根目录执行：

```powershell
npm.cmd run server:dev
```

默认地址：

- `http://localhost:4000`

## 已实现接口

- `GET /api/v1/health`
- `GET /api/v1/me`
- `GET /api/v1/realtime/bootstrap`
- `GET /api/v1/station/summary`
- `GET /api/v1/station/maintenance-programs`
- `GET /api/v1/overview`
- `GET /api/v1/zones`
- `GET /api/v1/zones/:zoneId`
- `GET /api/v1/alerts`
- `POST /api/v1/alerts/:alertId/ack`
- `GET /api/v1/devices`
- `GET /api/v1/cameras`
- `GET /api/v1/documents`
- `GET /api/v1/drawings`
- `GET /api/v1/models`
- `GET /api/v1/models/scene`
- `GET /api/v1/models/ifc`
- `GET /api/v1/models/:modelId`
- `GET /api/v1/models/:modelId/floors`
- `GET /api/v1/work-orders`
- `GET /api/v1/maintenance-plans`
- `GET /api/v1/energy/overview`
- `GET /api/v1/mobile-inspection/overview`
- `GET /api/v1/cim`

## 前端联调

推荐 `.env.local`：

```text
VITE_DATA_SOURCE=http
VITE_API_BASE_URL=/api/v1
PORT=4000
```

如果你想渐进切换，也可以保留 `VITE_DATA_SOURCE=mock`，再按模块覆盖：

```text
VITE_AUTH_DATA_SOURCE=http
VITE_REALTIME_DATA_SOURCE=http
VITE_STATION_DATA_SOURCE=http
VITE_ZONE_DATA_SOURCE=http
VITE_OVERVIEW_DATA_SOURCE=http
VITE_DOCUMENT_DATA_SOURCE=http
VITE_MODEL_DATA_SOURCE=http
VITE_ALERT_DATA_SOURCE=http
VITE_DEVICE_DATA_SOURCE=http
VITE_WORKORDER_DATA_SOURCE=http
VITE_ENERGY_DATA_SOURCE=http
VITE_MOBILE_INSPECTION_DATA_SOURCE=http
VITE_CIM_DATA_SOURCE=http
```

Vite 开发环境已将 `/api` 代理到 `http://localhost:4000`。

## 验证

```powershell
npm.cmd run verify:all
npm.cmd run build
```
