import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">Affiliate Management System</Link>
        <nav className="nav-links">
          {!user && (
            <>
              <Link to="/register-affiliate">Register</Link>
              <Link to="/login">Login</Link>
            </>
          )}
          {user?.role === "affiliate" && <Link to="/affiliate/dashboard">Dashboard</Link>}
          {user?.role === "admin" && <Link to="/admin/dashboard">Admin Panel</Link>}
          {user && <button className="btn btn-secondary" onClick={onLogout}>Logout</button>}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
