import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault();

    // ================= VALIDATION =================
    if (!fullName || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/signup", {
        name: fullName,
        email: email,
        password: password,
      });

      alert(res.data.message || "Signup successful");

      navigate("/login"); // better than homepage
    } catch (err) {
      console.log("Signup Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={registerUser}>
        <h2 style={styles.title}>Recruiter Signup</h2>
        <p style={styles.subtitle}>Create your AI hiring account</p>

        {/* FULL NAME */}
        <div style={styles.inputWrapper}>
          <span style={styles.icon}>👤</span>
          <input
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* EMAIL */}
        <div style={styles.inputWrapper}>
          <span style={styles.icon}>📧</span>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* PASSWORD */}
        <div style={styles.inputWrapper}>
          <span style={styles.icon}>🔒</span>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "380px",
    padding: "35px",
    borderRadius: "14px",
    background: "#ffffff",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    textAlign: "center",
  },

  title: {
    marginBottom: "5px",
    color: "#0f172a",
  },

  subtitle: {
    marginBottom: "25px",
    fontSize: "14px",
    color: "#64748b",
  },

  inputWrapper: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "0 10px",
    marginBottom: "15px",
    background: "#fff",
  },

  icon: {
    fontSize: "16px",
    marginRight: "8px",
  },

  input: {
    width: "100%",
    padding: "12px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  footerText: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#334155",
  },

  link: {
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Signup;