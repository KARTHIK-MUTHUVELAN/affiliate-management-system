import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import StatusBadge from "../../components/common/StatusBadge";

function FraudAlerts() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get("/admin/fraud-alerts").then(({ data }) => setRows(data));
  }, []);

  return (
    <AdminLayout>
      <h2 className="section-title">Fraud Alerts</h2>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Affiliate</th>
              <th>Reason</th>
              <th>Severity</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? rows.map((row) => (
              <tr key={row._id}>
                <td>{row.affiliateId?.affiliateCode || "-"}</td>
                <td>{row.reason}</td>
                <td><StatusBadge value={row.severity} /></td>
                <td>{new Date(row.createdAt).toLocaleString()}</td>
              </tr>
            )) : (
              <tr><td colSpan="4">No fraud alerts found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default FraudAlerts;
