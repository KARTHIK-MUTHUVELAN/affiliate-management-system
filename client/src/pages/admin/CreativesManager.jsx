import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import api from "../../services/api";

function CreativesManager() {
  const [items, setItems] = useState([]);
  const [creative, setCreative] = useState({
    title: "",
    type: "banner",
    imageUrl: "",
    fileUrl: "",
    couponCode: "",
    description: "",
  });
  const [notice, setNotice] = useState("");

  const load = () => api.get("/creatives").then(({ data }) => setItems(data));
  useEffect(() => { load(); }, []);

  const createCreative = async (e) => {
    e.preventDefault();
    await api.post("/creatives", creative);
    setNotice("Creative added successfully");
    setCreative({
      title: "",
      type: "banner",
      imageUrl: "",
      fileUrl: "",
      couponCode: "",
      description: "",
    });
    load();
  };

  const generateCoupon = async () => {
    const { data } = await api.post("/coupons/generate", {
      title: "Generated Promo Coupon",
      description: "Auto-generated from admin panel",
    });
    setNotice(`Coupon created: ${data.creative.couponCode}`);
    load();
  };

  return (
    <AdminLayout>
      <h2 className="section-title">Creatives & Coupons</h2>
      {notice ? <div className="notice success">{notice}</div> : null}
      <div className="grid grid-2">
        <form className="card" onSubmit={createCreative}>
          <h3>Add Creative</h3>
          <div className="form-group">
            <label>Title</label>
            <input value={creative.title} onChange={(e) => setCreative({ ...creative, title: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Type</label>
            <select value={creative.type} onChange={(e) => setCreative({ ...creative, type: e.target.value })}>
              <option value="banner">Banner</option>
              <option value="text">Text</option>
              <option value="coupon">Coupon</option>
              <option value="template">Template</option>
            </select>
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input value={creative.imageUrl} onChange={(e) => setCreative({ ...creative, imageUrl: e.target.value })} />
          </div>
          <div className="form-group">
            <label>File URL</label>
            <input value={creative.fileUrl} onChange={(e) => setCreative({ ...creative, fileUrl: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Coupon Code</label>
            <input value={creative.couponCode} onChange={(e) => setCreative({ ...creative, couponCode: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea rows="3" value={creative.description} onChange={(e) => setCreative({ ...creative, description: e.target.value })} />
          </div>
          <div className="actions">
            <button className="btn btn-primary">Save Creative</button>
            <button type="button" className="btn btn-secondary" onClick={generateCoupon}>Generate Coupon</button>
          </div>
        </form>

        <div className="card">
          <h3>Available Assets</h3>
          {items.map((item) => (
            <div key={item._id} style={{ padding: "10px 0", borderBottom: "1px solid #e2e8f0" }}>
              <strong>{item.title}</strong>
              <div className="muted">{item.type}</div>
              {item.couponCode ? <div>Coupon: {item.couponCode}</div> : null}
              <div>{item.description}</div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default CreativesManager;
