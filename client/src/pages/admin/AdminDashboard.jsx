import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import MetricCard from "../../components/common/MetricCard";

function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/admin/dashboard").then(({ data }) => setData(data));
  }, []);

  if (!data) return <AdminLayout><div className="card">Loading dashboard...</div></AdminLayout>;

  return (
    <AdminLayout>
      <h2 className="section-title">Admin Dashboard</h2>
      <div className="grid grid-4">
        <MetricCard title="Total Affiliates" value={data.overview.totalAffiliates} />
        <MetricCard title="Total Clicks" value={data.overview.totalClicks} />
        <MetricCard title="Total Conversions" value={data.overview.totalConversions} />
        <MetricCard title="Conversion Rate" value={`${data.overview.conversionRate}%`} />
      </div>
      <div className="grid grid-3" style={{ marginTop: 16 }}>
        <MetricCard title="Total Paid" value={`₹${data.overview.totalPaid}`} />
        <MetricCard title="Fraud Alerts" value={data.overview.fraudCount} />
        <MetricCard title="Top Affiliates" value={data.topAffiliates.length} />
      </div>
      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Top Affiliates</h3>
          {data.topAffiliates.map((a) => (
            <div key={a._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{a.userId?.name}</strong>
              <div className="muted">{a.userId?.email}</div>
              <div>Earnings: ₹{a.totalEarnings}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Latest Conversions</h3>
          {data.latestConversions.map((c) => (
            <div key={c._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{c.orderId}</strong> - {c.productId?.name || "Product"} - ₹{c.saleAmount}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
