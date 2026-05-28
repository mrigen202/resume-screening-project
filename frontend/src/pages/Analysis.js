import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Analysis() {
  const [data, setData] = useState([]);
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load skills from localStorage when component mounts
    const savedSkills = localStorage.getItem("requiredSkills");
    if (savedSkills) setRequiredSkills(JSON.parse(savedSkills));
    
    fetchData(); 
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await API.get("/analysis");
      setData(res.data || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const shortlist = async (item) => {
    try {
      const { _id, ...candidateData } = item;
      await API.post("/shortlist", candidateData);
      alert("Candidate shortlisted successfully!");
    } catch (err) { alert("Already shortlisted."); }
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await API.delete(`/delete-analysis/${id}`);
      setData(data.filter((item) => item._id !== id));
    } catch (err) { alert("Delete failed"); }
  };

  return (
    <div style={styles.page}>
      <Sidebar />
      <div style={styles.main}>
        <div style={styles.header}>
          <div>
            <h1>Candidate Ranking</h1>
            {/* Conditional Rendering: Only show if data exists */}
            {data.length > 0 && requiredSkills.length > 0 && (
              <p style={styles.reqSkills}>
                <strong>Skills Required: </strong> 
                {requiredSkills.join(", ")}
              </p>
            )}
          </div>
          <button onClick={fetchData} style={styles.refreshBtn}>🔄 Refresh</button>
        </div>
        
        {loading ? <p>Processing candidates...</p> : data.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No candidates analyzed. Please run an analysis from the Dashboard.</p>
          </div>
        ) : (
          <div style={styles.cardContainer}>
            {data.map((item, i) => (
              <div key={item._id} style={styles.card}>
                <div style={styles.rankContainer}>
                  <div style={styles.rankLabel}>RANK</div>
                  <div style={styles.rankNumber}>{i + 1}</div>
                </div>
                
                <div style={styles.info}>
                  <h3 style={styles.title}>Experience: {item.experience}</h3>
                  <p style={styles.subText}>Email: {item.email}</p>
                  
                  <div style={styles.skillBox}>
                    <strong>Matched Skills:</strong> 
                    <div style={styles.tags}>
                      {item.matched_skills && item.matched_skills.length > 0 ? 
                        item.matched_skills.map(s => <span key={s} style={styles.tag}>{s}</span>) 
                        : <span style={styles.noMatch}>No specific skill matches</span>}
                    </div>
                  </div>
                </div>

                <div style={styles.scoreSection}>
                  <div style={styles.scoreValue}>{item.score}%</div>
                  <div style={styles.scoreLabel}>Match Score</div>
                </div>

                <div style={styles.actions}>
                  <button onClick={() => shortlist(item)} style={styles.shortBtn}>⭐ Shortlist</button>
                  <button onClick={() => deleteCandidate(item._id)} style={styles.delBtn}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" },
  main: { flex: 1, padding: 40 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  reqSkills: { fontSize: 14, color: "#475569", marginTop: "-5px", marginBottom: "10px", fontWeight: "500" },
  emptyState: { padding: 40, background: "#fff", borderRadius: 12, textAlign: "center", color: "#64748b", border: "1px solid #e2e8f0" },
  card: { background: "#fff", padding: 20, borderRadius: 12, marginBottom: 15, display: "flex", alignItems: "center", gap: 20, border: "1px solid #e2e8f0" },
  
  rankContainer: { display: "flex", flexDirection: "column", alignItems: "center", minWidth: "70px" },
  rankLabel: { fontSize: 10, color: "#64748b", fontWeight: "bold", letterSpacing: "1px" },
  rankNumber: { fontSize: 32, fontWeight: "800", color: "#0f172a" },
  
  info: { flex: 1 },
  title: { margin: "0 0 5px 0", color: "#1e293b", fontSize: 18 },
  subText: { color: "#64748b", fontSize: 13, margin: 0 },
  skillBox: { marginTop: 12 },
  tags: { display: "flex", gap: 6, marginTop: 5, flexWrap: "wrap" },
  tag: { background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0", padding: "3px 10px", borderRadius: 12, fontSize: 11, fontWeight: "600" },
  noMatch: { fontSize: 12, color: "#94a3b8" },
  
  scoreSection: { textAlign: "center", minWidth: "90px" },
  scoreValue: { fontSize: 24, fontWeight: "800", color: "#0284c7" },
  scoreLabel: { fontSize: 10, color: "#64748b", textTransform: "uppercase", fontWeight: "bold" },
  
  actions: { display: "flex", flexDirection: "column", gap: 5 },
  shortBtn: { background: "#0ea5e9", color: "white", border: "none", padding: "8px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  delBtn: { background: "#fee2e2", border: "none", padding: "8px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 },
  refreshBtn: { background: "#fff", border: "1px solid #ccc", padding: "8px 16px", borderRadius: 8, cursor: "pointer" }
};

export default Analysis;