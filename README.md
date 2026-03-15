# ArchSI Wuhan Station FM

一个面向“武汉站站房物业、设备维保与工单管理平台”的前后端一体项目。当前仓库已经具备：

- React + TypeScript + Vite 前端工作台
- 模块化单体 Node 后端
- `mock / http` 双数据源切换
- 会话、权限、实时 bootstrap 协议占位
- 一键验证脚本

## 当前覆盖模块

- 站房总览
- 设备告警工作台
- 区域资产
- 资料中心
- 图纸工作台
- 3D BIM 场景
- IFC 工作台
- 监控联动
- 工单维保
- 能耗分析
- 移动巡检
- CIM 空间态势

## 本地运行

前端开发：

```powershell
npm.cmd run dev
```

后端开发：

```powershell
npm.cmd run server:dev
```

生产预览：

```powershell
npm.cmd run build
npm.cmd run preview
```

## 联调配置

创建 `.env.local`：

```text
VITE_DATA_SOURCE=http
VITE_API_BASE_URL=/api/v1
PORT=4000
```

如果只想局部联调，也可以保留 `VITE_DATA_SOURCE=mock`，再按模块覆盖：

```text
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
VITE_AUTH_DATA_SOURCE=http
VITE_REALTIME_DATA_SOURCE=http
```

## 验证

```powershell
npm.cmd run verify:all
npm.cmd run build
```

## 关键文档

- `PROJECT_SCOPE.md`
- `FEATURE_INVENTORY.md`
- `ARCHITECTURE.md`
- `API_CONTRACT.md`
- `ROADMAP.md`
- `DECISIONS.md`
- `SESSION_LOG.md`
- `DEPLOYMENT.md`
- `WUHAN_STATION_DATA_DICTIONARY.md`

## 当前状态

截至 `2026-03-15`：

- 前端已完成武汉站站房物业维保语义切换
- 后端内存接口已完成同一语义切换
- `mock` 与 `http` 两条链路返回的字段和文案已对齐
- 实时能力仍为 bootstrap 协议占位，尚未接真实 WebSocket / SSE
- BIM / IFC / PDF 仍是高保真工作台壳，尚未接真实渲染与解析能力
