import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";
import MetricCard from "../../components/common/MetricCard";
import StatusBadge from "../../components/common/StatusBadge";

function AffiliateDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/affiliates/dashboard").then(({ data }) => setData(data));
  }, []);

  return (
    <AffiliateLayout>
      <h2 className="section-title">Affiliate Dashboard</h2>
      {!data ? <div className="card">Loading dashboard...</div> : (
        <>
          <div className="grid grid-4">
            <MetricCard title="Total Clicks" value={data.stats.totalClicks} />
            <MetricCard title="Conversions" value={data.stats.totalConversions} />
            <MetricCard title="Earnings" value={`₹${data.stats.totalEarnings}`} />
            <MetricCard title="Available Balance" value={`₹${data.stats.availableBalance}`} helper={`${data.stats.conversionRate}% conversion rate`} />
          </div>

          <div className="grid grid-2" style={{ marginTop: 16 }}>
            <div className="card">
              <h3>Recent Conversions</h3>
              {data.recentConversions.length ? data.recentConversions.map((item) => (
                <div key={item._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
                  <strong>{item.orderId}</strong> - {item.productId?.name || "Product"} - ₹{item.saleAmount}
                  <div><StatusBadge value={item.status} /></div>
                </div>
              )) : <p className="muted">No conversions yet.</p>}
            </div>

            <div className="card">
              <h3>Recent Referral Links</h3>
              {data.recentLinks.length ? data.recentLinks.map((item) => (
                <div key={item._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
                  <div className="muted">{item.baseUrl}</div>
                  <div className="code-box">{item.referralUrl}</div>
                </div>
              )) : <p className="muted">No links created yet.</p>}
            </div>
          </div>
        </>
      )}
    </AffiliateLayout>
  );
}

export default AffiliateDashboard;
