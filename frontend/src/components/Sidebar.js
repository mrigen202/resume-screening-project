import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.sidebar}>
      {/* BRAND */}
      <div style={styles.brand}>
        <div style={styles.logoBox}>ARS</div>
        <div>
          <h2 style={styles.title}>ShortlistX</h2>
          <p style={styles.subtitle}>Resume Screening System</p>
        </div>
      </div>

      {/* MENU */}
      <div style={styles.menu}>
        <Link
          to="/dashboard"
          style={{
            ...styles.link,
            ...(isActive("/dashboard") ? styles.active : {}),
          }}
        >
          📊 Dashboard
        </Link>

        <Link
          to="/analysis"
          style={{
            ...styles.link,
            ...(isActive("/analysis") ? styles.active : {}),
          }}
        >
          📈 Analysis
        </Link>

        <Link
          to="/shortlisted"
          style={{
            ...styles.link,
            ...(isActive("/shortlisted") ? styles.active : {}),
          }}
        >
          ⭐ Shortlisted
        </Link>

        


      </div>

      {/* PROFILE */}
      <div style={styles.profile}>
        <div style={styles.avatar}>R</div>
        <div>
          <p style={styles.name}>Recruiter</p>
          <p style={styles.email}>
            {localStorage.getItem("userEmail") || "admin@ats.com"}
          </p>
        </div>
      </div>


       {/* HOME BUTTON */}
      <Link to="/" style={styles.homeBtn}>
        🏠 Home
      </Link>



      {/* LOGOUT */}
      <button onClick={logout} style={styles.logoutBtn}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "260px",
    height: "100vh",
    background: "#ffffff",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    justifyContent: "space-between",
    fontFamily: "Arial, sans-serif",
  },

  /* BRAND */
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "30px",
  },

  logoBox: {
    width: "38px",
    height: "38px",
    background: "#111827",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "10px",
    fontWeight: "bold",
  },

  title: {
    fontSize: "16px",
    margin: 0,
    color: "#111827",
  },

  subtitle: {
    fontSize: "12px",
    margin: 0,
    color: "#6b7280",
  },

  /* MENU */
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "10px",
  },

  link: {
    textDecoration: "none",
    color: "#374151",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "14px",
    background: "#f9fafb",
    transition: "0.2s",
  },

  active: {
    background: "#e0f2fe",
    color: "#0369a1",
    fontWeight: "600",
    border: "1px solid #bae6fd",
  },

  /* PROFILE */
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px",
    borderTop: "1px solid #e5e7eb",
    marginTop: "20px",
  },

  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
  },

  name: {
    margin: 0,
    fontSize: "13px",
    fontWeight: "bold",
  },

  email: {
    margin: 0,
    fontSize: "11px",
    color: "#6b7280",
  },

    /* HOME BUTTON */

homeBtn: {
  marginTop: "10px",
  padding: "10px",
  background: "#f3f4f6",
  color: "#111827",
  textDecoration: "none",
  borderRadius: "8px",
  textAlign: "center",
  fontSize: "14px",
  border: "1px solid #e5e7eb",
},






  /* LOGOUT */
  logoutBtn: {
    marginTop: "15px",
    padding: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Sidebar;