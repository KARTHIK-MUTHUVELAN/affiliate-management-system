import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

const links = [
  { to: "/affiliate/dashboard", label: "Dashboard" },
  { to: "/affiliate/links", label: "My Links" },
  { to: "/affiliate/conversions", label: "Conversions" },
  { to: "/affiliate/payouts", label: "Payouts" },
  { to: "/affiliate/creatives", label: "Creatives" },
  { to: "/affiliate/profile", label: "Profile" },
];

function AffiliateLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar title="Affiliate Panel" links={links} />
        <main className="content">{children}</main>
      </div>
    </>
  );
}

export default AffiliateLayout;
