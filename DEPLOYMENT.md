# 部署说明

## 1. 环境要求

- Node.js 18+
- npm 9+

## 2. 前端环境变量

最小可用配置：

```text
VITE_DATA_SOURCE=http
VITE_API_BASE_URL=/api/v1
```

可选模块级覆盖：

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

## 3. 本地部署

后端：

```powershell
npm.cmd run server:dev
```

前端：

```powershell
npm.cmd run dev
```

## 4. 构建验证

```powershell
npm.cmd run verify:all
npm.cmd run build
npm.cmd run preview
```

## 5. 代理要求

- 前端默认请求 `/api/v1`
- Vite 开发环境已将 `/api` 代理到 `http://localhost:4000`
- 生产环境建议通过 Nginx 或网关统一转发到后端服务

## 6. 当前限制

- 后端仍是内存数据，不持久化写操作
- `realtime` 仅提供 bootstrap 协议，不提供真实 WS 服务
- 文档、模型、图纸仍以元数据演示为主，尚未接对象存储签名链路
