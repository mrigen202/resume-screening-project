import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loginUser = async () => {
    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/login", {
        email,
        password,
      });

      setMessage(res.data.message);

      if (res.data.message === "Login success") {
        // ✅ IMPORTANT: store auth state
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);

        navigate("/dashboard");
      }
    } catch (err) {
      setMessage("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Recruiter Login</h2>
        <p style={styles.subtitle}>Access your AI hiring dashboard</p>

        {/* EMAIL */}
        <div style={styles.inputWrapper}>
          <span style={styles.icon}>📧</span>
          <input
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* PASSWORD */}
        <div style={styles.inputWrapper}>
          <span style={styles.icon}>🔒</span>
          <input
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={loginUser}
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && <p style={styles.message}>{message}</p>}

        <Link to="/signup" style={styles.link}>
          Don’t have an account? Sign up
        </Link>
      </div>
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
    transition: "0.3s",
  },

  message: {
    marginTop: "10px",
    fontSize: "13px",
    color: "#ef4444",
  },

  link: {
    display: "block",
    marginTop: "15px",
    fontSize: "13px",
    color: "#0f172a",
    textDecoration: "none",
  },
};

export default Login;