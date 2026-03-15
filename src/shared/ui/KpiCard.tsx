type KpiCardProps = {
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "accent" | "warning";
};

export function KpiCard({ label, value, hint, tone = "default" }: KpiCardProps) {
  return (
    <article className={`kpi-card kpi-card--${tone}`}>
      <div className="kpi-card__label">{label}</div>
      <div className="kpi-card__value">{value}</div>
      <div className="kpi-card__hint">{hint}</div>
    </article>
  );
}
