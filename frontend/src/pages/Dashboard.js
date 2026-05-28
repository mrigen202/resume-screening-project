import React, { useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
// 1. Ensure this file exists at src/assets/shortlistx.jpg
import backgroundImage from "../assets/shortlistx.jpg"; 

function Dashboard() {
  const [jobDesc, setJobDesc] = useState("");
  const [files, setFiles] = useState([]);
  const [resumesData, setResumesData] = useState([]);
  const [rankedData, setRankedData] = useState([]);
  const [loading, setLoading] = useState(false);

  // 2. Defining functions inside the component scope
  const uploadFiles = async () => {
    if (!files.length) return alert("Please select files first");
    const formData = new FormData();
    for (let file of files) formData.append("files", file);
    try {
      const res = await API.post("/upload", formData);
      setResumesData(res.data.data);
      alert(`Successfully parsed ${res.data.count} resumes`);
    } catch (err) {
      alert("Upload failed. Check your Flask server.");
    }
  };

  const analyze = async () => {
    if (!jobDesc || resumesData.length === 0) 
      return alert("Please enter Job Description and upload resumes");

    setLoading(true);
    try {
      const res = await API.post("/analyze", {
        job_description: jobDesc,
        resumes: resumesData,
      });
      localStorage.setItem("requiredSkills", JSON.stringify(res.data.required_skills));
      setRankedData(res.data.results);
      alert("Analysis successful! Data saved to Database.");
    } catch (err) {
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ ...styles.pageContainer, backgroundImage: `url(${backgroundImage})` }}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.glassCard}>
          <h1 style={styles.headerTitle}>ShortlistX</h1>
          
          <div style={styles.inputGroup}>
            <h3 style={styles.label}>1. Paste Job Description</h3>
            <textarea 
              style={styles.textarea} 
              value={jobDesc} 
              onChange={(e) => setJobDesc(e.target.value)} 
              placeholder="Enter skills and requirements..."
            />
          </div>

          <div style={styles.inputGroup}>
            <h3 style={styles.label}>2. Upload Resumes</h3>
            <input type="file" multiple onChange={(e) => setFiles(e.target.files)} style={styles.fileInput} />
            <button onClick={uploadFiles} style={styles.btn}>Parse Resumes</button>
            <span style={styles.statusText}>{resumesData.length} files parsed</span>
          </div>

          <button onClick={analyze} style={styles.analyzeBtn}>
            {loading ? "Analyzing..." : "Analyze & Rank"}
          </button>

          {rankedData.length > 0 && (
            <div style={styles.results}>
              <h2>Results Saved</h2>
              <Link to="/analysis" style={styles.link}>View Full Analysis Page →</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: { 
    display: "flex", 
    minHeight: "100vh", 
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  },
  main: { flex: 1, padding: 40, display: "flex", alignItems: "center", justifyContent: "center" },
  glassCard: { 
    width: "100%", maxWidth: "600px", padding: "40px",
    background: "rgba(128, 123, 123, 0.56)",
    backdropFilter: "blur(15px)",
    borderRadius: "20px", 
    border: "1px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 8px 32px 0 rgba(230, 220, 220, 0.65)",
    color: "#fcf7f7"
  },
  headerTitle: { marginBottom: "30px", textAlign: "center" },
  inputGroup: { marginBottom: "20px" },
  label: { fontSize: "12px", marginBottom: "8px", textTransform: "uppercase", opacity: "0.8" },
  textarea: { 
    width: "100%", height: "100px", padding: "12px", borderRadius: "10px", 
    background: "rgb(255, 255, 255)", border: "1px solid rgba(255,255,255,0.1)", 
    color: "#353434", boxSizing: "border-box" 
  },
  fileInput: { display: "block", marginBottom: "10px", fontSize: "14px" },
  btn: { padding: "8px 16px", background: "#6366f1", border: "none", color: "#fff", borderRadius: "6px", cursor: "pointer" },
  statusText: { marginLeft: "10px", fontSize: "12px" },
  analyzeBtn: { 
    width: "100%", padding: "15px", background: "#4f46e5", color: "#fff", 
    border: "none", borderRadius: "10px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" 
  },
  results: { marginTop: "20px", textAlign: "center", padding: "15px", background: "rgba(34, 197, 94, 0.2)", borderRadius: "10px" },
  link: { color: "#86efac", fontWeight: "bold", textDecoration: "none" }
};

export default Dashboard;