import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <div className="container page">
        <section className="hero">
          <h1>Complete Affiliate Marketing Platform</h1>
          <p>
            Recruit affiliates, approve applications, manage referral links, track clicks and
            conversions, calculate commissions, process payouts, and analyze performance from a
            unified dashboard.
          </p>
          <div className="actions" style={{ marginTop: 18 }}>
            <Link className="btn btn-primary" to="/register-affiliate">Become an Affiliate</Link>
            <Link className="btn btn-secondary" to="/login">Login</Link>
          </div>
        </section>

        <section className="grid grid-3">
          <div className="card">
            <h3>Affiliate Recruitment</h3>
            <p className="muted">Registration, KYC upload, approval workflow, and profile management.</p>
          </div>
          <div className="card">
            <h3>Tracking & Attribution</h3>
            <p className="muted">Referral links, sub-id tracking, cookie support, conversions, and fraud checks.</p>
          </div>
          <div className="card">
            <h3>Commissions & Payouts</h3>
            <p className="muted">Rules, pending-approved-paid flow, thresholds, TDS, and payment history.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
