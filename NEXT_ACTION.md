# 下一步行动

## 当前建议任务

- 任务 ID：`PHASE2-01`
- 任务名称：数据持久化设计
- 所属阶段：`Phase 2`

## 当前状态

一阶段主体已经完成：

- 前端工作台可运行
- 后端演示接口可运行
- `mock / http` 可切换
- 武汉站站房物业维保语义已完成切换
- 验证脚本可一键回归

## 当前建议动作

- 运行 `npm.cmd run verify:all`
- 用 `VITE_DATA_SOURCE=http` 做一次完整联调预览
- 开始设计数据库表：
  - station
  - zone
  - device
  - alert
  - work_order
  - maintenance_plan
  - inspection_task
  - document
  - model

## 新窗口启动提示词

```text
请先阅读 README.md、PROJECT_SCOPE.md、FEATURE_INVENTORY.md、ROADMAP.md、DECISIONS.md、SESSION_LOG.md、NEXT_ACTION.md。
先用 5-10 条总结当前项目状态、已完成范围、剩余二期缺口和建议下一步，不要直接开始大改。
如果本轮目标是二期开发，请优先从数据库设计、对象存储、实时推送、BIM/PDF 正式能力中选择一项推进。
```
