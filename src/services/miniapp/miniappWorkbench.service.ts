import { miniAppService } from "./miniapp.service";
import type { MiniAppServiceSignal, MiniAppWorkbenchSnapshot, StatusTone } from "../../shared/types/smart-park";

function getToolTone(tool: { completionRate: number }): StatusTone {
  if (tool.completionRate >= 95) return "success";
  if (tool.completionRate >= 90) return "info";
  if (tool.completionRate >= 85) return "warning";
  return "critical";
}

function getToolAction(tool: { name: string; completionRate: number; submissions: number }) {
  if (tool.completionRate < 90) return `优先优化 ${tool.name} 的流转节点，减少现场回填遗漏。`;
  if (tool.submissions >= 80) return `保持 ${tool.name} 的高频入口稳定，并继续强化扫码与定位联动。`;
  return `可继续沉淀 ${tool.name} 的标准模板，提升外协复用率。`;
}

function getReportTone(sentiment: "positive" | "neutral" | "negative"): StatusTone {
  if (sentiment === "positive") return "success";
  if (sentiment === "negative") return "critical";
  return "warning";
}

export const miniAppWorkbenchService = {
  async getMiniAppWorkbench(): Promise<MiniAppWorkbenchSnapshot> {
    const mobileInspection = await miniAppService.getMiniAppSnapshot();

    const toolBoard: MiniAppServiceSignal[] = [...mobileInspection.tools]
      .map((tool) => ({
        ...tool,
        tone: getToolTone(tool),
        suggestedAction: getToolAction(tool),
      }))
      .sort((left, right) => right.submissions - left.submissions || right.completionRate - left.completionRate);

    const fieldReportBoard = [...mobileInspection.fieldReports]
      .map((report) => ({
        ...report,
        tone: getReportTone(report.sentiment),
      }))
      .sort((left, right) => {
        const leftScore = left.sentiment === "negative" ? 2 : left.sentiment === "neutral" ? 1 : 0;
        const rightScore = right.sentiment === "negative" ? 2 : right.sentiment === "neutral" ? 1 : 0;
        return rightScore - leftScore;
      });

    const negativeReport = fieldReportBoard.find((item) => item.sentiment === "negative");

    return {
      summary: [
        { label: "今日活跃巡检", value: `${mobileInspection.staff.activeToday}`, hint: `月活 ${mobileInspection.staff.monthlyActive}`, tone: "accent" },
        { label: "外协在岗", value: `${mobileInspection.staff.externalUsers}`, hint: "当前已纳入移动端的外协账号数。" },
        { label: "闭环率", value: `${mobileInspection.staff.closeRate}%`, hint: "衡量移动端工单与巡检闭环效率。" },
        { label: "待关注反馈", value: `${fieldReportBoard.filter((item) => item.sentiment !== "positive").length}`, hint: "建议优先处理负向与中性现场反馈。", tone: "warning" },
      ],
      focusTool: toolBoard[0] ?? null,
      toolBoard,
      fieldReportBoard,
      sentimentMix: [
        { label: "正向", value: fieldReportBoard.filter((item) => item.sentiment === "positive").length },
        { label: "中性", value: fieldReportBoard.filter((item) => item.sentiment === "neutral").length },
        { label: "负向", value: fieldReportBoard.filter((item) => item.sentiment === "negative").length },
      ],
      nextActions: [
        toolBoard[0] ? `优先稳住高频工具 ${toolBoard[0].name} 的提报链路。` : "当前暂无重点工具。",
        negativeReport ? `尽快处理负向反馈: ${negativeReport.content}` : "当前暂无需要紧急升级的现场反馈。",
        mobileInspection.staff.closeRate >= 90 ? "当前闭环率稳定，可继续补强移动端标准作业模板。" : "建议优先排查闭环率偏低的流转节点。",
      ],
    };
  },
};
