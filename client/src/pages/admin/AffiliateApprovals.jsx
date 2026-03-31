import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";
import StatusBadge from "../../components/common/StatusBadge";

function AffiliateApprovals() {
  const [rows, setRows] = useState([]);
  const [notice, setNotice] = useState("");

  const load = () => api.get("/admin/affiliates").then(({ data }) => setRows(data));

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, type) => {
    await api.put(`/admin/affiliate/${id}/${type}`);
    setNotice(`Affiliate ${type}d successfully`);
    load();
  };

  return (
    <AdminLayout>
      <h2 className="section-title">Affiliate Approval Workflow</h2>
      {notice ? <div className="notice success">{notice}</div> : null}
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Affiliate Code</th>
              <th>Status</th>
              <th>KYC</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row._id}>
                <td>{row.userId?.name}</td>
                <td>{row.userId?.email}</td>
                <td>{row.affiliateCode}</td>
                <td><StatusBadge value={row.userId?.status} /></td>
                <td>
                  {row.kycDocument ? (
                    <a href={`http://localhost:5000${row.kycDocument}`} target="_blank">View</a>
                  ) : "No document"}
                </td>
                <td>
                  <div className="actions">
                    <button className="btn btn-success" onClick={() => updateStatus(row.userId._id, "approve")}>Approve</button>
                    <button className="btn btn-danger" onClick={() => updateStatus(row.userId._id, "reject")}>Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default AffiliateApprovals;
