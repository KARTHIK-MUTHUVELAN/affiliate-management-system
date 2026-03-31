import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import MetricCard from "../../components/common/MetricCard";

function Reports() {
  const [adminData, setAdminData] = useState(null);
  const [roiData, setRoiData] = useState(null);

  useEffect(() => {
    Promise.all([api.get("/reports/admin"), api.get("/reports/roi")]).then(([a, r]) => {
      setAdminData(a.data);
      setRoiData(r.data);
    });
  }, []);

  if (!adminData || !roiData) return <AdminLayout><div className="card">Loading reports...</div></AdminLayout>;

  return (
    <AdminLayout>
      <h2 className="section-title">Admin Reports</h2>
      <div className="grid grid-4">
        <MetricCard title="Affiliates" value={adminData.overview.totalAffiliates} />
        <MetricCard title="Clicks" value={adminData.overview.totalClicks} />
        <MetricCard title="Conversions" value={adminData.overview.totalConversions} />
        <MetricCard title="Total Paid" value={`₹${adminData.overview.totalPaid}`} />
      </div>

      <div className="grid grid-3" style={{ marginTop: 16 }}>
        <MetricCard title="Revenue" value={`₹${roiData.revenue}`} />
        <MetricCard title="Payout Cost" value={`₹${roiData.payoutCost}`} />
        <MetricCard title="ROI" value={`${roiData.roi}%`} />
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Top Affiliates</h3>
          {adminData.topAffiliates.map((item) => (
            <div key={item._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{item.userId?.name}</strong> - ₹{item.totalEarnings}
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Payout Summary</h3>
          {adminData.payoutSummary.map((item) => (
            <div key={item._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{item.affiliateId?.affiliateCode}</strong> - ₹{item.finalAmount} - {item.payoutStatus}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default Reports;
