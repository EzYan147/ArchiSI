import { documentService } from "./document.service";
import type {
  DocumentCategorySummary,
  DocumentItem,
  DocumentWorkbenchSnapshot,
  DrawingWorkbenchSnapshot,
} from "../../shared/types/smart-park";

function buildCategorySummary(category: DocumentItem["category"], documents: DocumentItem[]): DocumentCategorySummary {
  const matchingDocuments = documents.filter((item) => item.category === category);
  const latestDocument = [...matchingDocuments].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))[0];

  return {
    category,
    count: matchingDocuments.length,
    latestVersion: latestDocument?.version ?? "-",
    latestUpdateAt: latestDocument?.updatedAt ?? "-",
  };
}

export const documentWorkbenchService = {
  async getDocumentWorkbench(): Promise<DocumentWorkbenchSnapshot> {
    const [documents, drawings] = await Promise.all([documentService.getDocuments(), documentService.getDrawings()]);

    const categories: DocumentItem["category"][] = ["图纸", "模型", "手册", "报告", "合同"];
    const latestDocuments = [...documents].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt)).slice(0, 4);
    const reviewQueue = documents.filter((item) => item.status !== "已发布");

    return {
      documents,
      categories: categories.map((category) => buildCategorySummary(category, documents)),
      highlightedDocument: latestDocuments[0] ?? null,
      highlightedDrawing: drawings[0] ?? null,
      latestDocuments,
      reviewQueue,
      publishedCount: documents.filter((item) => item.status === "已发布").length,
    };
  },

  async getDrawingWorkbench(): Promise<DrawingWorkbenchSnapshot> {
    const drawings = await documentService.getDrawings();
    const selectedDrawing = drawings[0] ?? null;

    return {
      drawings,
      selectedDrawing,
      pageLabels: selectedDrawing ? Array.from({ length: Math.min(selectedDrawing.pages, 8) }, (_, index) => `P${index + 1}`) : [],
      toolset: ["缩放", "翻页", "全屏", "问题标注", "关联模型"],
      checklist: ["确认版本", "核对专业", "查看关联设备", "记录整改点"],
    };
  },
};
