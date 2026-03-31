function MetricCard({ title, value, helper }) {
  return (
    <div className="card">
      <div className="metric-title">{title}</div>
      <div className="metric-value">{value}</div>
      {helper ? <small className="muted">{helper}</small> : null}
    </div>
  );
}

export default MetricCard;
