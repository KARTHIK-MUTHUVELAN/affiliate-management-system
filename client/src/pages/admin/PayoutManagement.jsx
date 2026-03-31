import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import StatusBadge from "../../components/common/StatusBadge";

function PayoutManagement() {
  const [rows, setRows] = useState([]);
  const [notice, setNotice] = useState("");

  const load = () => api.get("/payouts/history").then(({ data }) => setRows(data));

  useEffect(() => { load(); }, []);

  const processAllPending = async () => {
    const pendingIds = rows.filter((r) => r.payoutStatus !== "completed").map((r) => r._id);
    if (!pendingIds.length) return setNotice("No pending payouts");
    const { data } = await api.post("/payouts/process-bulk", { payoutIds: pendingIds });
    setNotice(data.message);
    load();
  };

  return (
    <AdminLayout>
      <div className="actions" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <h2 className="section-title" style={{ margin: 0 }}>Payout Management</h2>
        <button className="btn btn-primary" onClick={processAllPending}>Process All Pending</button>
      </div>
      {notice ? <div className="notice success">{notice}</div> : null}
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Affiliate</th>
              <th>Total</th>
              <th>TDS</th>
              <th>Final</th>
              <th>Method</th>
              <th>Status</th>
              <th>Transaction Ref</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row._id}>
                <td>{row.affiliateId?.affiliateCode || "-"}</td>
                <td>₹{row.totalAmount}</td>
                <td>₹{row.tdsAmount}</td>
                <td>₹{row.finalAmount}</td>
                <td>{row.paymentMethod}</td>
                <td><StatusBadge value={row.payoutStatus} /></td>
                <td>{row.transactionRef || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default PayoutManagement;
