type BarChartItem = {
  label: string;
  value: number;
};

type BarChartProps = {
  items: BarChartItem[];
  suffix?: string;
};

export function BarChart({ items, suffix = "" }: BarChartProps) {
  if (items.length === 0) {
    return <p className="muted">暂无数据</p>;
  }

  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="bar-chart">
      {items.map((item) => (
        <div className="bar-chart__row" key={item.label}>
          <div className="bar-chart__meta">
            <span>{item.label}</span>
            <strong>
              {item.value}
              {suffix}
            </strong>
          </div>
          <div className="bar-chart__track">
            <div className="bar-chart__fill" style={{ width: `${(item.value / maxValue) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
