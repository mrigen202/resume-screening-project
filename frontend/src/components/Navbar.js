import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>ShortlistX</h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/dashboard" style={styles.signup}>Dashboard</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#030303",
    color: "white",
    alignItems: "center",
    position: "sticky",
    top: 0,
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#eff8ef",
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },
  signup: {
    background: "#38bdf8",
    padding: "8px 15px",
    borderRadius: "6px",
    color: "black",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Navbar;