import type { ReactNode } from "react";

type StatusPillProps = {
  children: ReactNode;
  tone?: "neutral" | "info" | "warning" | "critical" | "success";
};

export function StatusPill({ children, tone = "neutral" }: StatusPillProps) {
  return <span className={`status-pill status-pill--${tone}`}>{children}</span>;
}
