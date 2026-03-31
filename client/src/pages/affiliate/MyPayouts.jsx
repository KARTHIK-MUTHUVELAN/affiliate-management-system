import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";

function MyPayouts() {
  const [rows, setRows] = useState([]);
  const [notice, setNotice] = useState("");

  const load = () => api.get("/affiliates/payouts").then(({ data }) => setRows(data));

  useEffect(() => { load(); }, []);

  const requestPayout = async () => {
    setNotice("");
    try {
      const { data } = await api.post("/payouts/request");
      setNotice(data.message);
      load();
    } catch (error) {
      setNotice(error.response?.data?.message || "Payout request failed");
    }
  };

  return (
    <AffiliateLayout>
      <div className="actions" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <h2 className="section-title" style={{ margin: 0 }}>My Payouts</h2>
        <button className="btn btn-primary" onClick={requestPayout}>Request Payout</button>
      </div>
      {notice ? <div className="notice success">{notice}</div> : null}
      <Table
        columns={["Total", "TDS", "Final", "Method", "Status", "Transaction Ref"]}
        rows={rows}
        renderRow={(row) => (
          <tr key={row._id}>
            <td>₹{row.totalAmount}</td>
            <td>₹{row.tdsAmount}</td>
            <td>₹{row.finalAmount}</td>
            <td>{row.paymentMethod}</td>
            <td><StatusBadge value={row.payoutStatus} /></td>
            <td>{row.transactionRef || "-"}</td>
          </tr>
        )}
      />
    </AffiliateLayout>
  );
}

export default MyPayouts;
