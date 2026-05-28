import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          AI Powered Resume Screening System
        </h1>

        <p style={styles.subtitle}>
          Upload resumes, analyze candidates, and rank them instantly using NLP .
        </p>

        <div style={styles.buttons}>
          <button onClick={() => navigate("/signup")} style={styles.primary}>
            Get Started
          </button>

          
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <div style={styles.card}>
          ⚡ Fast Resume Parsing
        </div>

        <div style={styles.card}>
          🧠 AI Candidate Ranking
        </div>

        <div style={styles.card}>
          📊 Analysis Dashboard
        </div>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "80px 20px",
    background: "#0f172a",
    color: "white",
  },
  title: {
    fontSize: "40px",
    marginBottom: "15px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#cbd5e1",
    marginBottom: "25px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  primary: {
    padding: "12px 25px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  secondary: {
    padding: "12px 25px",
    background: "transparent",
    border: "1px solid white",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
  features: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "50px",
    flexWrap: "wrap",
  },
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    width: "200px",
    textAlign: "center",
    fontWeight: "bold",
  },
};

export default Home;