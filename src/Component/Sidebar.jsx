import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import { AuthContext } from "./AuthContext";

function Sidebar() {
  const [open, setOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <>
      {/* TOP BAR */}
      <header className="topbar">
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>
        <h2 className="logo">UWIMBABAZI Jeanne</h2>
      </header>

      {/* SIDEBAR */}
      <aside className={open ? "sidebar open" : "sidebar"}>
        <Link to="/home" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/team" onClick={() => setOpen(false)}>Team</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        <Link to="/users" onClick={() => setOpen(false)}>Users</Link>
        
        {/* User-specific links */}
        {user?.role === "admin" && (
          <>
            <div className="sidebar-divider"></div>
            <Link to="/admin" onClick={() => setOpen(false)} className="admin-link">
              Admin Dashboard
            </Link>
          </>
        )}
        
        {user ? (
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        ) : (
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        )}
      </aside>

      {/* OVERLAY */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
    </>
  );
}

export default Sidebar;
