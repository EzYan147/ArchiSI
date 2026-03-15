import { useState } from "react";
import { documentWorkbenchService } from "../../services/document/documentWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { KpiCard } from "../../shared/ui/KpiCard";
import { Panel } from "../../shared/ui/Panel";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";
import type { DocumentItem } from "../../shared/types/smart-park";

type DocumentCategoryFilter = "全部" | DocumentItem["category"];

export function DocumentsPage() {
  const workbench = useAsyncData(documentWorkbenchService.getDocumentWorkbench);
  const [category, setCategory] = useState<DocumentCategoryFilter>("全部");

  if (workbench.error) {
    return <StateNotice title="资料中心加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载资料中心" message="正在组织图纸、模型、手册、报告和维保合同的分类关系。" />;
  }

  const snapshot = workbench.data;
  const visibleDocuments = category === "全部" ? snapshot.documents : snapshot.documents.filter((item) => item.category === category);

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        <KpiCard label="资料总量" value={`${snapshot.documents.length}`} hint="图纸、模型、手册、报告和合同统一管理。" />
        <KpiCard label="已发布" value={`${snapshot.publishedCount}`} hint="当前可被运维团队直接使用。" tone="accent" />
        <KpiCard label="待复核" value={`${snapshot.reviewQueue.length}`} hint="适合作为流程和审批入口。" tone="warning" />
        <KpiCard label="图纸入口" value={snapshot.highlightedDrawing?.name ?? "-"} hint="后续可直接跳转到 PDF 预览。" />
      </div>

      <Panel title="分类总览" eyebrow="Categories">
        <div className="category-grid">
          {snapshot.categories.map((item) => (
            <button
              className={`category-card ${category === item.category ? "category-card--active" : ""}`}
              key={item.category}
              onClick={() => setCategory(item.category)}
              type="button"
            >
              <span>{item.category}</span>
              <strong>{item.count}</strong>
              <p className="muted">
                最新 {item.latestVersion} / {item.latestUpdateAt}
              </p>
            </button>
          ))}
          <button
            className={`category-card ${category === "全部" ? "category-card--active" : ""}`}
            onClick={() => setCategory("全部")}
            type="button"
          >
            <span>全部</span>
            <strong>{snapshot.documents.length}</strong>
            <p className="muted">查看完整资料资产池</p>
          </button>
        </div>
      </Panel>

      <div className="two-column-grid two-column-grid--wide">
        <Panel title="资料清单" eyebrow="Documents">
          <div className="stack">
            {visibleDocuments.map((document) => (
              <div className="table-row" key={document.id}>
                <div>
                  <strong>{document.name}</strong>
                  <p className="muted">
                    {document.category} / {document.size} / 更新于 {document.updatedAt}
                  </p>
                </div>
                <div className="table-row__meta">
                  <StatusPill tone="info">{document.version}</StatusPill>
                  <StatusPill tone={document.status === "已发布" ? "success" : "warning"}>{document.status}</StatusPill>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="焦点资料" eyebrow="Highlight">
            {snapshot.highlightedDocument ? (
              <div className="focus-card">
                <strong>{snapshot.highlightedDocument.name}</strong>
                <p className="muted">
                  {snapshot.highlightedDocument.category} / {snapshot.highlightedDocument.size}
                </p>
                <div className="metric-inline">
                  <StatusPill tone="info">{snapshot.highlightedDocument.version}</StatusPill>
                  <StatusPill tone={snapshot.highlightedDocument.status === "已发布" ? "success" : "warning"}>
                    {snapshot.highlightedDocument.status}
                  </StatusPill>
                </div>
                <p>这里后续将承接资料详情、版本流转、预览地址和关联设备入口。</p>
              </div>
            ) : (
              <p className="muted">当前暂无资料数据。</p>
            )}
          </Panel>

          <Panel title="最近更新" eyebrow="Recent">
            <div className="stack">
              {snapshot.latestDocuments.map((document) => (
                <article className="signal-card" key={document.id}>
                  <strong>{document.name}</strong>
                  <p className="muted">
                    {document.category} / {document.updatedAt} / {document.version}
                  </p>
                </article>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
