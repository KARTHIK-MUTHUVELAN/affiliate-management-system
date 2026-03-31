import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";

function MyLinks() {
  const [links, setLinks] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    baseUrl: "https://example.com/product/1",
    productId: "",
    subId: "",
    deepLink: "",
    expiryDate: "",
  });
  const [message, setMessage] = useState("");

  const load = async () => {
    const [linkRes, ruleRes] = await Promise.all([
      api.get("/links/my-links"),
      api.get("/commissions/rules")
    ]);
    setLinks(linkRes.data);
    const foundProducts = ruleRes.data.map((r) => r.productId).filter(Boolean);
    const unique = Array.from(new Map(foundProducts.map((p) => [p._id, p])).values());
    setProducts(unique);
    if (!form.productId && unique[0]?._id) {
      setForm((prev) => ({ ...prev, productId: unique[0]._id }));
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    await api.post("/links/create", form);
    setMessage("Referral link created successfully");
    load();
  };

  return (
    <AffiliateLayout>
      <h2 className="section-title">My Referral Links</h2>
      <div className="grid grid-2">
        <form className="card" onSubmit={submit}>
          <h3>Create New Link</h3>
          {message ? <div className="notice success">{message}</div> : null}
          <div className="form-group">
            <label>Base URL</label>
            <input value={form.baseUrl} onChange={(e) => setForm({ ...form, baseUrl: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Product</label>
            <select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })}>
              <option value="">Select Product</option>
              {products.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Sub ID</label>
              <input value={form.subId} onChange={(e) => setForm({ ...form, subId: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Expiry Date</label>
              <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Deep Link</label>
            <input value={form.deepLink} onChange={(e) => setForm({ ...form, deepLink: e.target.value })} />
          </div>
          <button className="btn btn-primary">Create Link</button>
        </form>

        <div className="card">
          <h3>Saved Links</h3>
          {links.length ? links.map((item) => (
            <div key={item._id} style={{ borderBottom: "1px solid #e2e8f0", padding: "10px 0" }}>
              <div><strong>{item.productId?.name || "General Link"}</strong></div>
              <div className="muted">{item.baseUrl}</div>
              <div className="code-box">{item.referralUrl}</div>
            </div>
          )) : <p className="muted">No links available.</p>}
        </div>
      </div>
    </AffiliateLayout>
  );
}

export default MyLinks;
