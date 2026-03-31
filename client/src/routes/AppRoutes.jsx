import { Routes, Route } from "react-router-dom";
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import AffiliateRegister from "../pages/public/AffiliateRegister";
import AffiliateDashboard from "../pages/affiliate/AffiliateDashboard";
import MyLinks from "../pages/affiliate/MyLinks";
import MyConversions from "../pages/affiliate/MyConversions";
import MyPayouts from "../pages/affiliate/MyPayouts";
import MyCreatives from "../pages/affiliate/MyCreatives";
import Profile from "../pages/affiliate/Profile";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AffiliateApprovals from "../pages/admin/AffiliateApprovals";
import CommissionRules from "../pages/admin/CommissionRules";
import PayoutManagement from "../pages/admin/PayoutManagement";
import Reports from "../pages/admin/Reports";
import FraudAlerts from "../pages/admin/FraudAlerts";
import CreativesManager from "../pages/admin/CreativesManager";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register-affiliate" element={<AffiliateRegister />} />

      <Route
        path="/affiliate/dashboard"
        element={<ProtectedRoute><RoleRoute role="affiliate"><AffiliateDashboard /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/affiliate/links"
        element={<ProtectedRoute><RoleRoute role="affiliate"><MyLinks /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/affiliate/conversions"
        element={<ProtectedRoute><RoleRoute role="affiliate"><MyConversions /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/affiliate/payouts"
        element={<ProtectedRoute><RoleRoute role="affiliate"><MyPayouts /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/affiliate/creatives"
        element={<ProtectedRoute><RoleRoute role="affiliate"><MyCreatives /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/affiliate/profile"
        element={<ProtectedRoute><RoleRoute role="affiliate"><Profile /></RoleRoute></ProtectedRoute>}
      />

      <Route
        path="/admin/dashboard"
        element={<ProtectedRoute><RoleRoute role="admin"><AdminDashboard /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/approvals"
        element={<ProtectedRoute><RoleRoute role="admin"><AffiliateApprovals /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/commissions"
        element={<ProtectedRoute><RoleRoute role="admin"><CommissionRules /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/payouts"
        element={<ProtectedRoute><RoleRoute role="admin"><PayoutManagement /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/reports"
        element={<ProtectedRoute><RoleRoute role="admin"><Reports /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/fraud-alerts"
        element={<ProtectedRoute><RoleRoute role="admin"><FraudAlerts /></RoleRoute></ProtectedRoute>}
      />
      <Route
        path="/admin/creatives"
        element={<ProtectedRoute><RoleRoute role="admin"><CreativesManager /></RoleRoute></ProtectedRoute>}
      />
    </Routes>
  );
}

export default AppRoutes;
