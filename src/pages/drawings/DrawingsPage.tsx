import { useState } from "react";
import { documentWorkbenchService } from "../../services/document/documentWorkbench.service";
import { useAsyncData } from "../../shared/hooks/useAsyncData";
import { Panel } from "../../shared/ui/Panel";
import { StateNotice } from "../../shared/ui/StateNotice";
import { StatusPill } from "../../shared/ui/StatusPill";

export function DrawingsPage() {
  const workbench = useAsyncData(documentWorkbenchService.getDrawingWorkbench);
  const [selectedDrawingId, setSelectedDrawingId] = useState<string | null>(null);

  if (workbench.error) {
    return <StateNotice title="图纸模块加载失败" message={workbench.error.message} tone="error" />;
  }

  if (workbench.loading || !workbench.data) {
    return <StateNotice title="正在加载图纸目录" message="正在准备图纸清单、工具栏和 PDF 预览舞台。" />;
  }

  const snapshot = workbench.data;
  const selectedDrawing = snapshot.drawings.find((item) => item.id === selectedDrawingId) ?? snapshot.selectedDrawing;

  return (
    <div className="page-grid">
      <div className="two-column-grid two-column-grid--wide">
        <Panel title="图纸目录" eyebrow="Drawings">
          <div className="stack">
            {snapshot.drawings.map((item) => (
              <button
                className={`building-list-row ${selectedDrawing?.id === item.id ? "building-list-row--active" : ""}`}
                key={item.id}
                onClick={() => setSelectedDrawingId(item.id)}
                type="button"
              >
                <div className="list-card__header">
                  <strong>{item.name}</strong>
                  <StatusPill tone="info">{item.version}</StatusPill>
                </div>
                <p className="muted">
                  {item.discipline} / {item.pages} 页 / 更新于 {item.updatedAt}
                </p>
              </button>
            ))}
          </div>
        </Panel>

        <div className="stack">
          <Panel title="PDF 工作台" eyebrow="Preview Stage">
            {selectedDrawing ? (
              <>
                <div className="pdf-toolbar">
                  {snapshot.toolset.map((tool) => (
                    <button className="quick-action" key={tool} type="button">
                      {tool}
                    </button>
                  ))}
                </div>
                <div className="drawing-preview">
                  <div className="drawing-preview__sheet">
                    <div className="drawing-preview__grid" />
                    <div className="drawing-preview__label">{selectedDrawing.name}</div>
                  </div>
                </div>
                <p className="muted">当前先保留高保真 PDF 舞台。后续接入 `pdf.js` 后，这里会替换成真实翻页与缩放能力。</p>
              </>
            ) : (
              <p className="muted">当前暂无可预览图纸。</p>
            )}
          </Panel>

          <div className="two-column-grid">
            <Panel title="页签预览" eyebrow="Pages">
              <div className="chip-wrap">
                {snapshot.pageLabels.map((label) => (
                  <button className="chip-button" key={label} type="button">
                    {label}
                  </button>
                ))}
              </div>
            </Panel>

            <Panel title="审阅清单" eyebrow="Checklist">
              <div className="stack">
                {snapshot.checklist.map((item) => (
                  <article className="signal-card" key={item}>
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}
