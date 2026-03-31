import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [notice, setNotice] = useState("");
  const [file, setFile] = useState(null);

  const load = async () => {
    const { data } = await api.get("/affiliates/profile");
    setProfile(data);
  };

  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    setNotice("");
    await api.put("/affiliates/profile", {
      address: profile.address,
      paymentMethod: profile.paymentMethod,
      paypalEmail: profile.paypalEmail,
      upiId: profile.upiId,
      cookieDuration: profile.cookieDuration,
      bankDetails: profile.bankDetails,
    });
    setNotice("Profile updated successfully");
    load();
  };

  const uploadKyc = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("document", file);
    await api.post("/affiliates/upload-kyc", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setNotice("KYC uploaded successfully");
    load();
  };

  if (!profile) return <AffiliateLayout><div className="card">Loading profile...</div></AffiliateLayout>;

  return (
    <AffiliateLayout>
      <h2 className="section-title">Affiliate Profile</h2>
      {notice ? <div className="notice success">{notice}</div> : null}
      <div className="grid grid-2">
        <form className="card" onSubmit={save}>
          <h3>Profile Information</h3>
          <div className="form-group">
            <label>Affiliate Code</label>
            <input value={profile.affiliateCode} disabled />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea rows="3" value={profile.address || ""} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Payment Method</label>
            <select value={profile.paymentMethod} onChange={(e) => setProfile({ ...profile, paymentMethod: e.target.value })}>
              <option value="upi">UPI</option>
              <option value="bank">Bank Transfer</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>UPI ID</label>
              <input value={profile.upiId || ""} onChange={(e) => setProfile({ ...profile, upiId: e.target.value })} />
            </div>
            <div className="form-group">
              <label>PayPal Email</label>
              <input value={profile.paypalEmail || ""} onChange={(e) => setProfile({ ...profile, paypalEmail: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Cookie Duration (days)</label>
            <input type="number" value={profile.cookieDuration || 30} onChange={(e) => setProfile({ ...profile, cookieDuration: Number(e.target.value) })} />
          </div>
          <button className="btn btn-primary">Save Profile</button>
        </form>

        <div className="card">
          <h3>KYC Upload</h3>
          <p className="muted">Upload document for approval workflow.</p>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-secondary" onClick={uploadKyc}>Upload KYC</button>
          </div>
          <p style={{ marginTop: 16 }}>
            Current file: {profile.kycDocument ? <a href={`http://localhost:5000${profile.kycDocument}`} target="_blank">View document</a> : "Not uploaded"}
          </p>
        </div>
      </div>
    </AffiliateLayout>
  );
}

export default Profile;
