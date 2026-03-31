import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";

function CommissionRules() {
  const [rules, setRules] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    type: "percentage",
    flatAmount: 0,
    percentage: 10,
    productId: "",
    minVolume: 0,
    maxVolume: 0,
    bonusAmount: 0,
  });

  const load = async () => {
    const rulesRes = await api.get("/commissions/rules");
    setRules(rulesRes.data);
    const list = rulesRes.data.map((r) => r.productId).filter(Boolean);
    const unique = Array.from(new Map(list.map((item) => [item._id, item])).values());
    setProducts(unique);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/commissions/rules", form);
    setForm({
      name: "",
      type: "percentage",
      flatAmount: 0,
      percentage: 10,
      productId: "",
      minVolume: 0,
      maxVolume: 0,
      bonusAmount: 0,
    });
    load();
  };

  return (
    <AdminLayout>
      <h2 className="section-title">Commission Rules</h2>
      <div className="grid grid-2">
        <form className="card" onSubmit={submit}>
          <h3>Create Rule</h3>
          <div className="form-group">
            <label>Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="percentage">Percentage</option>
                <option value="flat">Flat</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div className="form-group">
              <label>Product ID</label>
              <input value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} placeholder="Paste product id" />
            </div>
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Flat Amount</label>
              <input type="number" value={form.flatAmount} onChange={(e) => setForm({ ...form, flatAmount: Number(e.target.value) })} />
            </div>
            <div className="form-group">
              <label>Percentage</label>
              <input type="number" value={form.percentage} onChange={(e) => setForm({ ...form, percentage: Number(e.target.value) })} />
            </div>
          </div>
          <div className="grid grid-3">
            <div className="form-group">
              <label>Min Volume</label>
              <input type="number" value={form.minVolume} onChange={(e) => setForm({ ...form, minVolume: Number(e.target.value) })} />
            </div>
            <div className="form-group">
              <label>Max Volume</label>
              <input type="number" value={form.maxVolume} onChange={(e) => setForm({ ...form, maxVolume: Number(e.target.value) })} />
            </div>
            <div className="form-group">
              <label>Bonus</label>
              <input type="number" value={form.bonusAmount} onChange={(e) => setForm({ ...form, bonusAmount: Number(e.target.value) })} />
            </div>
          </div>
          <button className="btn btn-primary">Save Rule</button>
        </form>

        <div className="card">
          <h3>Saved Rules</h3>
          {rules.map((rule) => (
            <div key={rule._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{rule.name}</strong>
              <div className="muted">{rule.productId?.name || "No Product Linked"}</div>
              <div>Type: {rule.type}</div>
              <div>Flat: ₹{rule.flatAmount} | Percentage: {rule.percentage}% | Bonus: ₹{rule.bonusAmount}</div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default CommissionRules;
