import { useState } from "react";
import Navbar from "../../components/common/Navbar";
import api from "../../services/api";

function AffiliateRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    paymentMethod: "upi",
    paypalEmail: "",
    upiId: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const { data } = await api.post("/auth/register-affiliate", form);
      setMessage(data.message);
      setForm({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        paymentMethod: "upi",
        paypalEmail: "",
        upiId: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container page">
        <form className="card form-card" onSubmit={submit}>
          <h2>Affiliate Registration</h2>
          {message ? <div className="notice success">{message}</div> : null}
          {error ? <div className="notice error">{error}</div> : null}

          <div className="grid grid-2">
            <div className="form-group">
              <label>Full name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label>Password</label>
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label>Payment method</label>
              <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
                <option value="upi">UPI</option>
                <option value="bank">Bank Transfer</option>
                <option value="paypal">PayPal</option>
              </select>
            </div>
            <div className="form-group">
              <label>UPI ID</label>
              <input value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label>PayPal Email</label>
            <input value={form.paypalEmail} onChange={(e) => setForm({ ...form, paypalEmail: e.target.value })} />
          </div>

          <button className="btn btn-primary">Register</button>
        </form>
      </div>
    </>
  );
}

export default AffiliateRegister;
