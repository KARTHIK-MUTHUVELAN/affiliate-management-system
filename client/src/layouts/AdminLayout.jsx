import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

const links = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/approvals", label: "Approvals" },
  { to: "/admin/commissions", label: "Commission Rules" },
  { to: "/admin/payouts", label: "Payout Management" },
  { to: "/admin/reports", label: "Reports" },
  { to: "/admin/fraud-alerts", label: "Fraud Alerts" },
  { to: "/admin/creatives", label: "Creatives & Coupons" },
];

function AdminLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar title="Admin Panel" links={links} />
        <main className="content">{children}</main>
      </div>
    </>
  );
}

export default AdminLayout;
