function BarChart({ data, format = (value) => value }) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <ul className="bar-chart">
      {data.map((d) => (
        <li key={d.label}>
          <span className="bar-value">{format(d.value)}</span>
          <span className="bar-track">
            <span className="bar" style={{ height: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="muted">{d.label}</span>
        </li>
      ))}
    </ul>
  );
}

export default BarChart;
