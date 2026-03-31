import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";

function MyConversions() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get("/affiliates/conversions").then(({ data }) => setRows(data));
  }, []);

  return (
    <AffiliateLayout>
      <h2 className="section-title">My Conversions</h2>
      <Table
        columns={["Order ID", "Product", "Sale", "Commission", "Status"]}
        rows={rows}
        renderRow={(row) => (
          <tr key={row._id}>
            <td>{row.orderId}</td>
            <td>{row.productId?.name || "-"}</td>
            <td>₹{row.saleAmount}</td>
            <td>₹{row.commissionAmount}</td>
            <td><StatusBadge value={row.status} /></td>
          </tr>
        )}
      />
    </AffiliateLayout>
  );
}

export default MyConversions;
