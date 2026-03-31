function StatusBadge({ value }) {
  const key = String(value || "").toLowerCase();
  return <span className={`badge ${key}`}>{value}</span>;
}

export default StatusBadge;
